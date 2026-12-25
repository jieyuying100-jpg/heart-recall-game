(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ma="160",kh=0,Za=1,Vh=2,Nl=1,Fl=2,Vn=3,pi=0,We=1,Ze=2,ci=0,Cs=1,ja=2,Ja=3,Ka=4,Wh=5,Li=100,Xh=101,qh=102,$a=103,Qa=104,Yh=200,Zh=201,jh=202,Jh=203,oa=204,aa=205,Kh=206,$h=207,Qh=208,tu=209,eu=210,nu=211,iu=212,su=213,ru=214,ou=0,au=1,cu=2,Jr=3,lu=4,hu=5,uu=6,fu=7,ao=0,du=1,pu=2,li=0,mu=1,gu=2,_u=3,vu=4,xu=5,Mu=6,Ol=300,Us=301,Ds=302,ca=303,la=304,co=306,ha=1e3,wn=1001,ua=1002,Ge=1003,tc=1004,wo=1005,mn=1006,yu=1007,rr=1008,hi=1009,Su=1010,Eu=1011,ya=1012,Bl=1013,ii=1014,si=1015,or=1016,zl=1017,Gl=1018,Fi=1020,bu=1021,An=1023,Tu=1024,wu=1025,Oi=1026,Is=1027,Au=1028,Hl=1029,Ru=1030,kl=1031,Vl=1033,Ao=33776,Ro=33777,Co=33778,Po=33779,ec=35840,nc=35841,ic=35842,sc=35843,Wl=36196,rc=37492,oc=37496,ac=37808,cc=37809,lc=37810,hc=37811,uc=37812,fc=37813,dc=37814,pc=37815,mc=37816,gc=37817,_c=37818,vc=37819,xc=37820,Mc=37821,Lo=36492,yc=36494,Sc=36495,Cu=36283,Ec=36284,bc=36285,Tc=36286,Xl=3e3,Bi=3001,Pu=3200,Lu=3201,lo=0,Uu=1,vn="",Me="srgb",Yn="srgb-linear",Sa="display-p3",ho="display-p3-linear",Kr="linear",se="srgb",$r="rec709",Qr="p3",ts=7680,wc=519,Du=512,Iu=513,Nu=514,ql=515,Fu=516,Ou=517,Bu=518,zu=519,Ac=35044,Yl=35048,Rc="300 es",fa=1035,Xn=2e3,to=2001;class Bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Cc=1234567;const $s=Math.PI/180,ar=180/Math.PI;function ji(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]).toLowerCase()}function we(n,t,e){return Math.max(t,Math.min(e,n))}function Ea(n,t){return(n%t+t)%t}function Gu(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Hu(n,t,e){return n!==t?(e-n)/(t-n):0}function Qs(n,t,e){return(1-e)*n+e*t}function ku(n,t,e,i){return Qs(n,t,1-Math.exp(-e*i))}function Vu(n,t=1){return t-Math.abs(Ea(n,t*2)-t)}function Wu(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Xu(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function qu(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Yu(n,t){return n+Math.random()*(t-n)}function Zu(n){return n*(.5-Math.random())}function ju(n){n!==void 0&&(Cc=n);let t=Cc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ju(n){return n*$s}function Ku(n){return n*ar}function da(n){return(n&n-1)===0&&n!==0}function $u(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function eo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qu(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),m=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*m,a*l);break;case"YXY":n.set(c*m,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ms(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Be(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Zl={DEG2RAD:$s,RAD2DEG:ar,generateUUID:ji,clamp:we,euclideanModulo:Ea,mapLinear:Gu,inverseLerp:Hu,lerp:Qs,damp:ku,pingpong:Vu,smoothstep:Wu,smootherstep:Xu,randInt:qu,randFloat:Yu,randFloatSpread:Zu,seededRandom:ju,degToRad:Ju,radToDeg:Ku,isPowerOfTwo:da,ceilPowerOfTwo:$u,floorPowerOfTwo:eo,setQuaternionFromProperEuler:Qu,normalize:Be,denormalize:Ms};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,i,s,r,o,a,c,l){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],m=i[5],g=i[8],_=s[0],p=s[3],d=s[6],x=s[1],M=s[4],E=s[7],P=s[2],T=s[5],S=s[8];return r[0]=o*_+a*x+c*P,r[3]=o*p+a*M+c*T,r[6]=o*d+a*E+c*S,r[1]=l*_+h*x+f*P,r[4]=l*p+h*M+f*T,r[7]=l*d+h*E+f*S,r[2]=u*_+m*x+g*P,r[5]=u*p+m*M+g*T,r[8]=u*d+m*E+g*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,m=l*r-o*c,g=e*f+i*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Uo.makeScale(t,e)),this}rotate(t){return this.premultiply(Uo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Uo=new Yt;function jl(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tf(){const n=no("canvas");return n.style.display="block",n}const Pc={};function tr(n){n in Pc||(Pc[n]=!0,console.warn(n))}const Lc=new Yt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Uc=new Yt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xr={[Yn]:{transfer:Kr,primaries:$r,toReference:n=>n,fromReference:n=>n},[Me]:{transfer:se,primaries:$r,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ho]:{transfer:Kr,primaries:Qr,toReference:n=>n.applyMatrix3(Uc),fromReference:n=>n.applyMatrix3(Lc)},[Sa]:{transfer:se,primaries:Qr,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Uc),fromReference:n=>n.applyMatrix3(Lc).convertLinearToSRGB()}},ef=new Set([Yn,ho]),ee={enabled:!0,_workingColorSpace:Yn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!ef.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=xr[t].toReference,s=xr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return xr[n].primaries},getTransfer:function(n){return n===vn?Kr:xr[n].transfer}};function Ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Do(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let es;class Jl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{es===void 0&&(es=no("canvas")),es.width=t.width,es.height=t.height;const i=es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=no("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ps(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ps(e[i]/255)*255):e[i]=Ps(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nf=0;class Kl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=ji(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Io(s[o].image)):r.push(Io(s[o]))}else r=Io(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Io(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sf=0;class $e extends Bs{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,i=wn,s=wn,r=mn,o=rr,a=An,c=hi,l=$e.DEFAULT_ANISOTROPY,h=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=ji(),this.name="",this.source=new Kl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Bi?Me:vn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ha:t.x=t.x-Math.floor(t.x);break;case wn:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ha:t.y=t.y-Math.floor(t.y);break;case wn:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Me?Bi:Xl}set encoding(t){tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Bi?Me:vn}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Ol;$e.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,i=0,s=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],g=c[9],_=c[2],p=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,E=(m+1)/2,P=(d+1)/2,T=(h+u)/4,S=(f+_)/4,w=(g+p)/4;return M>E&&M>P?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=S/i):E>P?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=T/s,r=w/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=S/r,s=w/r),this.set(i,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(f-_)/x,this.z=(u-h)/x,this.w=Math.acos((l+m+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rf extends Bs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const s={width:t,height:e,depth:1};i.encoding!==void 0&&(tr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Bi?Me:vn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new $e(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Kl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends rf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class $l extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class of extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ji{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3];const u=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(f!==_||c!==u||l!==m||h!==g){let p=1-a;const d=c*u+l*m+h*g+f*_,x=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const P=Math.sqrt(M),T=Math.atan2(P,d*x);p=Math.sin(p*T)/P,a=Math.sin(a*T)/P}const E=a*x;if(c=c*p+u*E,l=l*p+m*E,h=h*p+g*E,f=f*p+_*E,p===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=P,l*=P,h*=P,f*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],u=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*m-l*u,t[e+1]=c*g+h*u+l*f-a*m,t[e+2]=l*g+h*m+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),u=c(i/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f-u*m*g;break;case"YXZ":this._x=u*h*f+l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f+u*m*g;break;case"ZXY":this._x=u*h*f-l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f-u*m*g;break;case"ZYX":this._x=u*h*f-l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f+u*m*g;break;case"YZX":this._x=u*h*f+l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f-u*m*g;break;case"XZY":this._x=u*h*f-l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f+u*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,i=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return No.copy(this).projectOnVector(t),this.sub(No)}reflect(t){return this.sub(No.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const No=new O,Dc=new Ji;class Ki{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mr.copy(i.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),yr.subVectors(this.max,ks),ns.subVectors(t.a,ks),is.subVectors(t.b,ks),ss.subVectors(t.c,ks),jn.subVectors(is,ns),Jn.subVectors(ss,is),Ei.subVectors(ns,ss);let e=[0,-jn.z,jn.y,0,-Jn.z,Jn.y,0,-Ei.z,Ei.y,jn.z,0,-jn.x,Jn.z,0,-Jn.x,Ei.z,0,-Ei.x,-jn.y,jn.x,0,-Jn.y,Jn.x,0,-Ei.y,Ei.x,0];return!Fo(e,ns,is,ss,yr)||(e=[1,0,0,0,1,0,0,0,1],!Fo(e,ns,is,ss,yr))?!1:(Sr.crossVectors(jn,Jn),e=[Sr.x,Sr.y,Sr.z],Fo(e,ns,is,ss,yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Bn=[new O,new O,new O,new O,new O,new O,new O,new O],Sn=new O,Mr=new Ki,ns=new O,is=new O,ss=new O,jn=new O,Jn=new O,Ei=new O,ks=new O,yr=new O,Sr=new O,bi=new O;function Fo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){bi.fromArray(n,r);const a=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),c=t.dot(bi),l=e.dot(bi),h=i.dot(bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const af=new Ki,Vs=new O,Oo=new O;class fr{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):af.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);const e=Vs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Vs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(Oo)),this.expandByPoint(Vs.copy(t.center).sub(Oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zn=new O,Bo=new O,Er=new O,Kn=new O,zo=new O,br=new O,Go=new O;class cf{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Bo.copy(t).add(e).multiplyScalar(.5),Er.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(Bo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Er),a=Kn.dot(this.direction),c=-Kn.dot(Er),l=Kn.lengthSq(),h=Math.abs(1-o*o);let f,u,m,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){const _=1/h;f*=_,u*=_,m=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Bo).addScaledVector(Er,u),m}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const i=zn.dot(this.direction),s=zn.dot(zn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,i,s,r){zo.subVectors(e,t),br.subVectors(i,t),Go.crossVectors(zo,br);let o=this.direction.dot(Go),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kn.subVectors(this.origin,t);const c=a*this.direction.dot(br.crossVectors(Kn,br));if(c<0)return null;const l=a*this.direction.dot(zo.cross(Kn));if(l<0||c+l>o)return null;const h=-a*Kn.dot(Go);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,i,s,r,o,a,c,l,h,f,u,m,g,_,p){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,u,m,g,_,p)}set(t,e,i,s,r,o,a,c,l,h,f,u,m,g,_,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=o*h,m=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,m=c*f,g=l*h,_=l*f;e[0]=u+_*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,m=c*f,g=l*h,_=l*f;e[0]=u-_*a,e[4]=-o*f,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,m=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=g*l-m,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*f,e[8]=g*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+g,e[10]=u-_*f}else if(t.order==="XZY"){const u=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=o*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lf,t,hf)}lookAt(t,e,i){const s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),$n.crossVectors(i,tn),$n.lengthSq()===0&&(Math.abs(i.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),$n.crossVectors(i,tn)),$n.normalize(),Tr.crossVectors(tn,$n),s[0]=$n.x,s[4]=Tr.x,s[8]=tn.x,s[1]=$n.y,s[5]=Tr.y,s[9]=tn.y,s[2]=$n.z,s[6]=Tr.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],m=i[13],g=i[2],_=i[6],p=i[10],d=i[14],x=i[3],M=i[7],E=i[11],P=i[15],T=s[0],S=s[4],w=s[8],v=s[12],y=s[1],R=s[5],L=s[9],B=s[13],U=s[2],I=s[6],N=s[10],W=s[14],k=s[3],V=s[7],J=s[11],z=s[15];return r[0]=o*T+a*y+c*U+l*k,r[4]=o*S+a*R+c*I+l*V,r[8]=o*w+a*L+c*N+l*J,r[12]=o*v+a*B+c*W+l*z,r[1]=h*T+f*y+u*U+m*k,r[5]=h*S+f*R+u*I+m*V,r[9]=h*w+f*L+u*N+m*J,r[13]=h*v+f*B+u*W+m*z,r[2]=g*T+_*y+p*U+d*k,r[6]=g*S+_*R+p*I+d*V,r[10]=g*w+_*L+p*N+d*J,r[14]=g*v+_*B+p*W+d*z,r[3]=x*T+M*y+E*U+P*k,r[7]=x*S+M*R+E*I+P*V,r[11]=x*w+M*L+E*N+P*J,r[15]=x*v+M*B+E*W+P*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],g=t[3],_=t[7],p=t[11],d=t[15];return g*(+r*c*f-s*l*f-r*a*u+i*l*u+s*a*m-i*c*m)+_*(+e*c*m-e*l*u+r*o*u-s*o*m+s*l*h-r*c*h)+p*(+e*l*f-e*a*m-r*o*f+i*o*m+r*a*h-i*l*h)+d*(-s*a*h-e*c*f+e*a*u+s*o*f-i*o*u+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],g=t[12],_=t[13],p=t[14],d=t[15],x=f*p*l-_*u*l+_*c*m-a*p*m-f*c*d+a*u*d,M=g*u*l-h*p*l-g*c*m+o*p*m+h*c*d-o*u*d,E=h*_*l-g*f*l+g*a*m-o*_*m-h*a*d+o*f*d,P=g*f*c-h*_*c-g*a*u+o*_*u+h*a*p-o*f*p,T=e*x+i*M+s*E+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/T;return t[0]=x*S,t[1]=(_*u*r-f*p*r-_*s*m+i*p*m+f*s*d-i*u*d)*S,t[2]=(a*p*r-_*c*r+_*s*l-i*p*l-a*s*d+i*c*d)*S,t[3]=(f*c*r-a*u*r-f*s*l+i*u*l+a*s*m-i*c*m)*S,t[4]=M*S,t[5]=(h*p*r-g*u*r+g*s*m-e*p*m-h*s*d+e*u*d)*S,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*d-e*c*d)*S,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*m+e*c*m)*S,t[8]=E*S,t[9]=(g*f*r-h*_*r-g*i*m+e*_*m+h*i*d-e*f*d)*S,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*d+e*a*d)*S,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*m-e*a*m)*S,t[12]=P*S,t[13]=(h*_*s-g*f*s+g*i*u-e*_*u-h*i*p+e*f*p)*S,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*p-e*a*p)*S,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*u+e*a*u)*S,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,m=r*h,g=r*f,_=o*h,p=o*f,d=a*f,x=c*l,M=c*h,E=c*f,P=i.x,T=i.y,S=i.z;return s[0]=(1-(_+d))*P,s[1]=(m+E)*P,s[2]=(g-M)*P,s[3]=0,s[4]=(m-E)*T,s[5]=(1-(u+d))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(g+M)*S,s[9]=(p-x)*S,s[10]=(1-(u+_))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=rs.set(s[0],s[1],s[2]).length();const o=rs.set(s[4],s[5],s[6]).length(),a=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);const l=1/r,h=1/o,f=1/a;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=f,En.elements[9]*=f,En.elements[10]*=f,e.setFromRotationMatrix(En),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Xn){const c=this.elements,l=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s);let m,g;if(a===Xn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===to)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Xn){const c=this.elements,l=1/(e-t),h=1/(i-s),f=1/(o-r),u=(e+t)*l,m=(i+s)*h;let g,_;if(a===Xn)g=(o+r)*f,_=-2*f;else if(a===to)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const rs=new O,En=new re,lf=new O(0,0,0),hf=new O(1,1,1),$n=new O,Tr=new O,tn=new O,Ic=new re,Nc=new Ji;class ke{constructor(t=0,e=0,i=0,s=ke.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ic.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ic,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ke.DEFAULT_ORDER="XYZ";class Ql{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let uf=0;const Fc=new O,os=new Ji,Gn=new re,wr=new O,Ws=new O,ff=new O,df=new Ji,Oc=new O(1,0,0),Bc=new O(0,1,0),zc=new O(0,0,1),pf={type:"added"},mf={type:"removed"};class xe extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new O,e=new ke,i=new Ji,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Yt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(Oc,t)}rotateY(t){return this.rotateOnAxis(Bc,t)}rotateZ(t){return this.rotateOnAxis(zc,t)}translateOnAxis(t,e){return Fc.copy(t).applyQuaternion(this.quaternion),this.position.add(Fc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oc,t)}translateY(t){return this.translateOnAxis(Bc,t)}translateZ(t){return this.translateOnAxis(zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wr.copy(t):wr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Ws,wr,this.up):Gn.lookAt(wr,Ws,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(Gn),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(pf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mf)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,df,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++){const r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++){const a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}xe.DEFAULT_UP=new O(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new O,Hn=new O,Ho=new O,kn=new O,as=new O,cs=new O,Gc=new O,ko=new O,Vo=new O,Wo=new O;let Ar=!1;class Tn{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),bn.subVectors(t,e),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){bn.subVectors(s,e),Hn.subVectors(i,e),Ho.subVectors(t,e);const o=bn.dot(bn),a=bn.dot(Hn),c=bn.dot(Ho),l=Hn.dot(Hn),h=Hn.dot(Ho),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,m=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getUV(t,e,i,s,r,o,a,c){return Ar===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ar=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,kn.x),c.addScaledVector(o,kn.y),c.addScaledVector(a,kn.z),c)}static isFrontFacing(t,e,i,s){return bn.subVectors(i,e),Hn.subVectors(t,e),bn.cross(Hn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),bn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Ar===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ar=!0),Tn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;as.subVectors(s,i),cs.subVectors(r,i),ko.subVectors(t,i);const c=as.dot(ko),l=cs.dot(ko);if(c<=0&&l<=0)return e.copy(i);Vo.subVectors(t,s);const h=as.dot(Vo),f=cs.dot(Vo);if(h>=0&&f<=h)return e.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(as,o);Wo.subVectors(t,r);const m=as.dot(Wo),g=cs.dot(Wo);if(g>=0&&m<=g)return e.copy(r);const _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(cs,a);const p=h*g-m*f;if(p<=0&&f-h>=0&&m-g>=0)return Gc.subVectors(r,s),a=(f-h)/(f-h+(m-g)),e.copy(s).addScaledVector(Gc,a);const d=1/(p+_+u);return o=_*d,a=u*d,e.copy(i).addScaledVector(as,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Xo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=Ea(t,1),e=we(e,0,1),i=we(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Xo(o,r,t+1/3),this.g=Xo(o,r,t),this.b=Xo(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Me){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){const i=th[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}copyLinearToSRGB(t){return this.r=Do(t.r),this.g=Do(t.g),this.b=Do(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return ee.fromWorkingColorSpace(De.copy(this),t),Math.round(we(De.r*255,0,255))*65536+Math.round(we(De.g*255,0,255))*256+Math.round(we(De.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(De.copy(this),e);const i=De.r,s=De.g,r=De.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Me){ee.fromWorkingColorSpace(De.copy(this),t);const e=De.r,i=De.g,s=De.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(Rr);const i=Qs(Qn.h,Rr.h,e),s=Qs(Qn.s,Rr.s,e),r=Qs(Qn.l,Rr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const De=new zt;zt.NAMES=th;let gf=0;class $i extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=Cs,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=aa,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oa&&(i.blendSrc=this.blendSrc),this.blendDst!==aa&&(i.blendDst=this.blendDst),this.blendEquation!==Li&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Jr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Zn extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new O,Cr=new ct;class on{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ac,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ms(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ms(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ms(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ms(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ms(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ac&&(t.usage=this.usage),t}}class eh extends on{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class nh extends on{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Xt extends on{constructor(t,e,i){super(new Float32Array(t),e,i)}}let _f=0;const ln=new re,qo=new xe,ls=new O,en=new Ki,Xs=new Ki,Te=new O;class _e extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jl(t)?nh:eh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,i){return ln.makeTranslation(t,e,i),this.applyMatrix4(ln),this}scale(t,e,i){return ln.makeScale(t,e,i),this.applyMatrix4(ln),this}lookAt(t){return qo.lookAt(t),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){const e=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Xt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new O,1/0);return}if(t){const i=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors(en.min,Xs.min),en.expandByPoint(Te),Te.addVectors(en.max,Xs.max),en.expandByPoint(Te)):(en.expandByPoint(Xs.min),en.expandByPoint(Xs.max))}en.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Te));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Te.fromBufferAttribute(a,l),c&&(ls.fromBufferAttribute(t,l),Te.add(ls)),s=Math.max(s,i.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*a),4));const c=this.getAttribute("tangent").array,l=[],h=[];for(let y=0;y<a;y++)l[y]=new O,h[y]=new O;const f=new O,u=new O,m=new O,g=new ct,_=new ct,p=new ct,d=new O,x=new O;function M(y,R,L){f.fromArray(s,y*3),u.fromArray(s,R*3),m.fromArray(s,L*3),g.fromArray(o,y*2),_.fromArray(o,R*2),p.fromArray(o,L*2),u.sub(f),m.sub(f),_.sub(g),p.sub(g);const B=1/(_.x*p.y-p.x*_.y);isFinite(B)&&(d.copy(u).multiplyScalar(p.y).addScaledVector(m,-_.y).multiplyScalar(B),x.copy(m).multiplyScalar(_.x).addScaledVector(u,-p.x).multiplyScalar(B),l[y].add(d),l[R].add(d),l[L].add(d),h[y].add(x),h[R].add(x),h[L].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:i.length}]);for(let y=0,R=E.length;y<R;++y){const L=E[y],B=L.start,U=L.count;for(let I=B,N=B+U;I<N;I+=3)M(i[I+0],i[I+1],i[I+2])}const P=new O,T=new O,S=new O,w=new O;function v(y){S.fromArray(r,y*3),w.copy(S);const R=l[y];P.copy(R),P.sub(S.multiplyScalar(S.dot(R))).normalize(),T.crossVectors(w,R);const B=T.dot(h[y])<0?-1:1;c[y*4]=P.x,c[y*4+1]=P.y,c[y*4+2]=P.z,c[y*4+3]=B}for(let y=0,R=E.length;y<R;++y){const L=E[y],B=L.start,U=L.count;for(let I=B,N=B+U;I<N;I+=3)v(i[I+0]),v(i[I+1]),v(i[I+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);const s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,f=new O;if(t)for(let u=0,m=t.count;u<m;u+=3){const g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h);let m=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*h;for(let d=0;d<h;d++)u[g++]=l[m++]}return new on(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const u=l[h],m=t(u,i);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hc=new re,Ti=new cf,Pr=new fr,kc=new O,hs=new O,us=new O,fs=new O,Yo=new O,Lr=new O,Ur=new ct,Dr=new ct,Ir=new ct,Vc=new O,Wc=new O,Xc=new O,Nr=new O,Fr=new O;class Re extends xe{constructor(t=new _e,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Lr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(Yo.fromBufferAttribute(f,t),o?Lr.addScaledVector(Yo,h):Lr.addScaledVector(Yo.sub(e),h))}e.add(Lr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(Pr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Pr,kc)===null||Ti.origin.distanceToSquared(kc)>(t.far-t.near)**2))&&(Hc.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(Hc),!(i.boundingBox!==null&&Ti.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],d=o[p.materialIndex],x=Math.max(p.start,m.start),M=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let E=x,P=M;E<P;E+=3){const T=a.getX(E),S=a.getX(E+1),w=a.getX(E+2);s=Or(this,d,t,i,l,h,f,T,S,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const x=a.getX(p),M=a.getX(p+1),E=a.getX(p+2);s=Or(this,o,t,i,l,h,f,x,M,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],d=o[p.materialIndex],x=Math.max(p.start,m.start),M=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let E=x,P=M;E<P;E+=3){const T=E,S=E+1,w=E+2;s=Or(this,d,t,i,l,h,f,T,S,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const x=p,M=p+1,E=p+2;s=Or(this,o,t,i,l,h,f,x,M,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function vf(n,t,e,i,s,r,o,a){let c;if(t.side===We?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===pi,a),c===null)return null;Fr.copy(a),Fr.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Fr);return l<e.near||l>e.far?null:{distance:l,point:Fr.clone(),object:n}}function Or(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,hs),n.getVertexPosition(c,us),n.getVertexPosition(l,fs);const h=vf(n,t,e,i,hs,us,fs,Nr);if(h){s&&(Ur.fromBufferAttribute(s,a),Dr.fromBufferAttribute(s,c),Ir.fromBufferAttribute(s,l),h.uv=Tn.getInterpolation(Nr,hs,us,fs,Ur,Dr,Ir,new ct)),r&&(Ur.fromBufferAttribute(r,a),Dr.fromBufferAttribute(r,c),Ir.fromBufferAttribute(r,l),h.uv1=Tn.getInterpolation(Nr,hs,us,fs,Ur,Dr,Ir,new ct),h.uv2=h.uv1),o&&(Vc.fromBufferAttribute(o,a),Wc.fromBufferAttribute(o,c),Xc.fromBufferAttribute(o,l),h.normal=Tn.getInterpolation(Nr,hs,us,fs,Vc,Wc,Xc,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new O,materialIndex:0};Tn.getNormal(hs,us,fs,f.normal),h.face=f}return h}class Mi extends _e{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let u=0,m=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2));function g(_,p,d,x,M,E,P,T,S,w,v){const y=E/S,R=P/w,L=E/2,B=P/2,U=T/2,I=S+1,N=w+1;let W=0,k=0;const V=new O;for(let J=0;J<N;J++){const z=J*R-B;for(let et=0;et<I;et++){const X=et*y-L;V[_]=X*x,V[p]=z*M,V[d]=U,l.push(V.x,V.y,V.z),V[_]=0,V[p]=0,V[d]=T>0?1:-1,h.push(V.x,V.y,V.z),f.push(et/S),f.push(1-J/w),W+=1}}for(let J=0;J<w;J++)for(let z=0;z<S;z++){const et=u+z+I*J,X=u+z+I*(J+1),j=u+(z+1)+I*(J+1),it=u+(z+1)+I*J;c.push(et,X,it),c.push(X,j,it),k+=6}a.addGroup(m,k,v),m+=k,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ns(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ze(n){const t={};for(let e=0;e<n.length;e++){const i=Ns(n[e]);for(const s in i)t[s]=i[s]}return t}function xf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ih(n){return n.getRenderTarget()===null?n.outputColorSpace:ee.workingColorSpace}const Mf={clone:Ns,merge:ze};var yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mi extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=xf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class sh extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class gn extends sh{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($s*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ds=-90,ps=1;class Ef extends xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new gn(ds,ps,t,e);s.layers=this.layers,this.add(s);const r=new gn(ds,ps,t,e);r.layers=this.layers,this.add(r);const o=new gn(ds,ps,t,e);o.layers=this.layers,this.add(o);const a=new gn(ds,ps,t,e);a.layers=this.layers,this.add(a);const c=new gn(ds,ps,t,e);c.layers=this.layers,this.add(c);const l=new gn(ds,ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===to)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class rh extends $e{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Us,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bf extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(tr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Bi?Me:vn),this.texture=new rh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:ci});r.uniforms.tEquirect.value=e;const o=new Re(s,r),a=e.minFilter;return e.minFilter===rr&&(e.minFilter=mn),new Ef(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const Zo=new O,Tf=new O,wf=new Yt;class Ci{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Zo.subVectors(i,e).cross(Tf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Zo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||wf.getNormalMatrix(t),s=this.coplanarPoint(Zo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new fr,Br=new O;class ba{constructor(t=new Ci,e=new Ci,i=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xn){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],m=s[8],g=s[9],_=s[10],p=s[11],d=s[12],x=s[13],M=s[14],E=s[15];if(i[0].setComponents(c-r,u-l,p-m,E-d).normalize(),i[1].setComponents(c+r,u+l,p+m,E+d).normalize(),i[2].setComponents(c+o,u+h,p+g,E+x).normalize(),i[3].setComponents(c-o,u-h,p-g,E-x).normalize(),i[4].setComponents(c-a,u-f,p-_,E-M).normalize(),e===Xn)i[5].setComponents(c+a,u+f,p+_,E+M).normalize();else if(e===to)i[5].setComponents(a,f,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Br.x=s.normal.x>0?t.max.x:t.min.x,Br.y=s.normal.y>0?t.max.y:t.min.y,Br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function oh(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Af(n,t){const e=t.isWebGL2,i=new WeakMap;function s(l,h){const f=l.array,u=l.usage,m=f.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,f,u),l.onUploadCallback();let _;if(f instanceof Float32Array)_=n.FLOAT;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=n.SHORT;else if(f instanceof Uint32Array)_=n.UNSIGNED_INT;else if(f instanceof Int32Array)_=n.INT;else if(f instanceof Int8Array)_=n.BYTE;else if(f instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,f){const u=h.array,m=h._updateRange,g=h.updateRanges;if(n.bindBuffer(f,l),m.count===-1&&g.length===0&&n.bufferSubData(f,0,u),g.length!==0){for(let _=0,p=g.length;_<p;_++){const d=g[_];e?n.bufferSubData(f,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count):n.bufferSubData(f,d.start*u.BYTES_PER_ELEMENT,u.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}m.count!==-1&&(e?n.bufferSubData(f,m.offset*u.BYTES_PER_ELEMENT,u,m.offset,m.count):n.bufferSubData(f,m.offset*u.BYTES_PER_ELEMENT,u.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){const u=i.get(l);(!u||u.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const f=i.get(l);if(f===void 0)i.set(l,s(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,l,h),f.version=l.version}}return{get:o,remove:a,update:c}}class Fs extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,m=[],g=[],_=[],p=[];for(let d=0;d<h;d++){const x=d*u-o;for(let M=0;M<l;M++){const E=M*f-r;g.push(E,-x,0),_.push(0,0,1),p.push(M/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<a;x++){const M=x+l*d,E=x+l*(d+1),P=x+1+l*(d+1),T=x+1+l*d;m.push(M,E,T),m.push(E,P,T)}this.setIndex(m),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fs(t.width,t.height,t.widthSegments,t.heightSegments)}}var Rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cf=`#ifdef USE_ALPHAHASH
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
#endif`,Pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,If=`#ifdef USE_AOMAP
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
#endif`,Nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ff=`#ifdef USE_BATCHING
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
#endif`,Of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hf=`#ifdef USE_IRIDESCENCE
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
#endif`,kf=`#ifdef USE_BUMPMAP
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Kf=`#define PI 3.141592653589793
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
} // validated`,$f=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qf=`vec3 transformedNormal = objectNormal;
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
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ed=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",rd=`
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
}`,od=`#ifdef USE_ENVMAP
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
#endif`,ad=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cd=`#ifdef USE_ENVMAP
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
#endif`,ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,md=`#ifdef USE_GRADIENTMAP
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
}`,gd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,_d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Md=`uniform bool receiveShadow;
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
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,Sd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wd=`PhysicalMaterial material;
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
#endif`,Ad=`struct PhysicalMaterial {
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
}`,Rd=`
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
#endif`,Cd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ld=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ud=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Id=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Nd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bd=`#if defined( USE_POINTS_UV )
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
#endif`,zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hd=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kd=`#ifdef USE_MORPHNORMALS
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
#endif`,Vd=`#ifdef USE_MORPHTARGETS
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
#endif`,Wd=`#ifdef USE_MORPHTARGETS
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
#endif`,Xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jd=`#ifdef USE_NORMALMAP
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
#endif`,Kd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$d=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fp=`float getShadowMask() {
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
}`,dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,_p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rp=`uniform sampler2D t2D;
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`#include <common>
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
}`,Ip=`#if DEPTH_PACKING == 3200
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
}`,Np=`#define DISTANCE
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
}`,Fp=`#define DISTANCE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`uniform float scale;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,kp=`uniform vec3 diffuse;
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
}`,Vp=`#define LAMBERT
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define MATCAP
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
}`,qp=`#define MATCAP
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
}`,Yp=`#define NORMAL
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
}`,Zp=`#define NORMAL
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
}`,jp=`#define PHONG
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
}`,Jp=`#define PHONG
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
}`,Kp=`#define STANDARD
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
}`,$p=`#define STANDARD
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
}`,Qp=`#define TOON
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
}`,t0=`#define TOON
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
}`,e0=`uniform float size;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 color;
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
}`,r0=`uniform float rotation;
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
}`,o0=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Rf,alphahash_pars_fragment:Cf,alphamap_fragment:Pf,alphamap_pars_fragment:Lf,alphatest_fragment:Uf,alphatest_pars_fragment:Df,aomap_fragment:If,aomap_pars_fragment:Nf,batching_pars_vertex:Ff,batching_vertex:Of,begin_vertex:Bf,beginnormal_vertex:zf,bsdfs:Gf,iridescence_fragment:Hf,bumpmap_pars_fragment:kf,clipping_planes_fragment:Vf,clipping_planes_pars_fragment:Wf,clipping_planes_pars_vertex:Xf,clipping_planes_vertex:qf,color_fragment:Yf,color_pars_fragment:Zf,color_pars_vertex:jf,color_vertex:Jf,common:Kf,cube_uv_reflection_fragment:$f,defaultnormal_vertex:Qf,displacementmap_pars_vertex:td,displacementmap_vertex:ed,emissivemap_fragment:nd,emissivemap_pars_fragment:id,colorspace_fragment:sd,colorspace_pars_fragment:rd,envmap_fragment:od,envmap_common_pars_fragment:ad,envmap_pars_fragment:cd,envmap_pars_vertex:ld,envmap_physical_pars_fragment:yd,envmap_vertex:hd,fog_vertex:ud,fog_pars_vertex:fd,fog_fragment:dd,fog_pars_fragment:pd,gradientmap_pars_fragment:md,lightmap_fragment:gd,lightmap_pars_fragment:_d,lights_lambert_fragment:vd,lights_lambert_pars_fragment:xd,lights_pars_begin:Md,lights_toon_fragment:Sd,lights_toon_pars_fragment:Ed,lights_phong_fragment:bd,lights_phong_pars_fragment:Td,lights_physical_fragment:wd,lights_physical_pars_fragment:Ad,lights_fragment_begin:Rd,lights_fragment_maps:Cd,lights_fragment_end:Pd,logdepthbuf_fragment:Ld,logdepthbuf_pars_fragment:Ud,logdepthbuf_pars_vertex:Dd,logdepthbuf_vertex:Id,map_fragment:Nd,map_pars_fragment:Fd,map_particle_fragment:Od,map_particle_pars_fragment:Bd,metalnessmap_fragment:zd,metalnessmap_pars_fragment:Gd,morphcolor_vertex:Hd,morphnormal_vertex:kd,morphtarget_pars_vertex:Vd,morphtarget_vertex:Wd,normal_fragment_begin:Xd,normal_fragment_maps:qd,normal_pars_fragment:Yd,normal_pars_vertex:Zd,normal_vertex:jd,normalmap_pars_fragment:Jd,clearcoat_normal_fragment_begin:Kd,clearcoat_normal_fragment_maps:$d,clearcoat_pars_fragment:Qd,iridescence_pars_fragment:tp,opaque_fragment:ep,packing:np,premultiplied_alpha_fragment:ip,project_vertex:sp,dithering_fragment:rp,dithering_pars_fragment:op,roughnessmap_fragment:ap,roughnessmap_pars_fragment:cp,shadowmap_pars_fragment:lp,shadowmap_pars_vertex:hp,shadowmap_vertex:up,shadowmask_pars_fragment:fp,skinbase_vertex:dp,skinning_pars_vertex:pp,skinning_vertex:mp,skinnormal_vertex:gp,specularmap_fragment:_p,specularmap_pars_fragment:vp,tonemapping_fragment:xp,tonemapping_pars_fragment:Mp,transmission_fragment:yp,transmission_pars_fragment:Sp,uv_pars_fragment:Ep,uv_pars_vertex:bp,uv_vertex:Tp,worldpos_vertex:wp,background_vert:Ap,background_frag:Rp,backgroundCube_vert:Cp,backgroundCube_frag:Pp,cube_vert:Lp,cube_frag:Up,depth_vert:Dp,depth_frag:Ip,distanceRGBA_vert:Np,distanceRGBA_frag:Fp,equirect_vert:Op,equirect_frag:Bp,linedashed_vert:zp,linedashed_frag:Gp,meshbasic_vert:Hp,meshbasic_frag:kp,meshlambert_vert:Vp,meshlambert_frag:Wp,meshmatcap_vert:Xp,meshmatcap_frag:qp,meshnormal_vert:Yp,meshnormal_frag:Zp,meshphong_vert:jp,meshphong_frag:Jp,meshphysical_vert:Kp,meshphysical_frag:$p,meshtoon_vert:Qp,meshtoon_frag:t0,points_vert:e0,points_frag:n0,shadow_vert:i0,shadow_frag:s0,sprite_vert:r0,sprite_frag:o0},pt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Un={basic:{uniforms:ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:ze([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:ze([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:ze([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:ze([pt.points,pt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:ze([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:ze([pt.common,pt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:ze([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:ze([pt.sprite,pt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:ze([pt.common,pt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:ze([pt.lights,pt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Un.physical={uniforms:ze([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const zr={r:0,b:0,g:0};function a0(n,t,e,i,s,r,o){const a=new zt(0);let c=r===!0?0:1,l,h,f=null,u=0,m=null;function g(p,d){let x=!1,M=d.isScene===!0?d.background:null;M&&M.isTexture&&(M=(d.backgroundBlurriness>0?e:t).get(M)),M===null?_(a,c):M&&M.isColor&&(_(M,1),x=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),M&&(M.isCubeTexture||M.mapping===co)?(h===void 0&&(h=new Re(new Mi(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Ns(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=ee.getTransfer(M.colorSpace)!==se,(f!==M||u!==M.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,m=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Re(new Fs(2,2),new mi({name:"BackgroundMaterial",uniforms:Ns(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=ee.getTransfer(M.colorSpace)!==se,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,m=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function _(p,d){p.getRGB(zr,ih(n)),i.buffers.color.setClear(zr.r,zr.g,zr.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(p,d=1){a.set(p),c=d,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(a,c)},render:g}}function c0(n,t,e,i){const s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=p(null);let l=c,h=!1;function f(U,I,N,W,k){let V=!1;if(o){const J=_(W,N,I);l!==J&&(l=J,m(l.object)),V=d(U,W,N,k),V&&x(U,W,N,k)}else{const J=I.wireframe===!0;(l.geometry!==W.id||l.program!==N.id||l.wireframe!==J)&&(l.geometry=W.id,l.program=N.id,l.wireframe=J,V=!0)}k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(V||h)&&(h=!1,w(U,I,N,W),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function _(U,I,N){const W=N.wireframe===!0;let k=a[U.id];k===void 0&&(k={},a[U.id]=k);let V=k[I.id];V===void 0&&(V={},k[I.id]=V);let J=V[W];return J===void 0&&(J=p(u()),V[W]=J),J}function p(U){const I=[],N=[],W=[];for(let k=0;k<s;k++)I[k]=0,N[k]=0,W[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:W,object:U,attributes:{},index:null}}function d(U,I,N,W){const k=l.attributes,V=I.attributes;let J=0;const z=N.getAttributes();for(const et in z)if(z[et].location>=0){const j=k[et];let it=V[et];if(it===void 0&&(et==="instanceMatrix"&&U.instanceMatrix&&(it=U.instanceMatrix),et==="instanceColor"&&U.instanceColor&&(it=U.instanceColor)),j===void 0||j.attribute!==it||it&&j.data!==it.data)return!0;J++}return l.attributesNum!==J||l.index!==W}function x(U,I,N,W){const k={},V=I.attributes;let J=0;const z=N.getAttributes();for(const et in z)if(z[et].location>=0){let j=V[et];j===void 0&&(et==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),et==="instanceColor"&&U.instanceColor&&(j=U.instanceColor));const it={};it.attribute=j,j&&j.data&&(it.data=j.data),k[et]=it,J++}l.attributes=k,l.attributesNum=J,l.index=W}function M(){const U=l.newAttributes;for(let I=0,N=U.length;I<N;I++)U[I]=0}function E(U){P(U,0)}function P(U,I){const N=l.newAttributes,W=l.enabledAttributes,k=l.attributeDivisors;N[U]=1,W[U]===0&&(n.enableVertexAttribArray(U),W[U]=1),k[U]!==I&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,I),k[U]=I)}function T(){const U=l.newAttributes,I=l.enabledAttributes;for(let N=0,W=I.length;N<W;N++)I[N]!==U[N]&&(n.disableVertexAttribArray(N),I[N]=0)}function S(U,I,N,W,k,V,J){J===!0?n.vertexAttribIPointer(U,I,N,k,V):n.vertexAttribPointer(U,I,N,W,k,V)}function w(U,I,N,W){if(i.isWebGL2===!1&&(U.isInstancedMesh||W.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();const k=W.attributes,V=N.getAttributes(),J=I.defaultAttributeValues;for(const z in V){const et=V[z];if(et.location>=0){let X=k[z];if(X===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(X=U.instanceColor)),X!==void 0){const j=X.normalized,it=X.itemSize,gt=e.get(X);if(gt===void 0)continue;const lt=gt.buffer,xt=gt.type,Et=gt.bytesPerElement,yt=i.isWebGL2===!0&&(xt===n.INT||xt===n.UNSIGNED_INT||X.gpuType===Bl);if(X.isInterleavedBufferAttribute){const wt=X.data,D=wt.stride,ht=X.offset;if(wt.isInstancedInterleavedBuffer){for(let Q=0;Q<et.locationSize;Q++)P(et.location+Q,wt.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Q=0;Q<et.locationSize;Q++)E(et.location+Q);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let Q=0;Q<et.locationSize;Q++)S(et.location+Q,it/et.locationSize,xt,j,D*Et,(ht+it/et.locationSize*Q)*Et,yt)}else{if(X.isInstancedBufferAttribute){for(let wt=0;wt<et.locationSize;wt++)P(et.location+wt,X.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let wt=0;wt<et.locationSize;wt++)E(et.location+wt);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let wt=0;wt<et.locationSize;wt++)S(et.location+wt,it/et.locationSize,xt,j,it*Et,it/et.locationSize*wt*Et,yt)}}else if(J!==void 0){const j=J[z];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(et.location,j);break;case 3:n.vertexAttrib3fv(et.location,j);break;case 4:n.vertexAttrib4fv(et.location,j);break;default:n.vertexAttrib1fv(et.location,j)}}}}T()}function v(){L();for(const U in a){const I=a[U];for(const N in I){const W=I[N];for(const k in W)g(W[k].object),delete W[k];delete I[N]}delete a[U]}}function y(U){if(a[U.id]===void 0)return;const I=a[U.id];for(const N in I){const W=I[N];for(const k in W)g(W[k].object),delete W[k];delete I[N]}delete a[U.id]}function R(U){for(const I in a){const N=a[I];if(N[U.id]===void 0)continue;const W=N[U.id];for(const k in W)g(W[k].object),delete W[k];delete N[U.id]}}function L(){B(),h=!0,l!==c&&(l=c,m(l.object))}function B(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:L,resetDefaultState:B,dispose:v,releaseStatesOfGeometry:y,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:E,disableUnusedAttributes:T}}function l0(n,t,e,i){const s=i.isWebGL2;let r;function o(h){r=h}function a(h,f){n.drawArrays(r,h,f),e.update(f,r,1)}function c(h,f,u){if(u===0)return;let m,g;if(s)m=n,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,f,u),e.update(f,r,u)}function l(h,f,u){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u;g++)this.render(h[g],f[g]);else{m.multiDrawArraysWEBGL(r,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=f[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function h0(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),d=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=u>0,E=o||t.has("OES_texture_float"),P=M&&E,T=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:u,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:d,maxFragmentUniforms:x,vertexTextures:M,floatFragmentTextures:E,floatVertexTextures:P,maxSamples:T}}function u0(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Ci,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const m=f.length!==0||u||i!==0||s;return s=u,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){const g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const x=r?0:i,M=x*4;let E=d.clippingState||null;c.value=E,E=h(g,u,M,m);for(let P=0;P!==M;++P)E[P]=e[P];d.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,m,g){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const d=m+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,E=m;M!==_;++M,E+=4)o.copy(f[M]).applyMatrix4(x,a),o.normal.toArray(p,E),p[E+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function f0(n){let t=new WeakMap;function e(o,a){return a===ca?o.mapping=Us:a===la&&(o.mapping=Ds),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ca||a===la)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new bf(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class ah extends sh{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ss=4,qc=[.125,.215,.35,.446,.526,.582],Ui=20,jo=new ah,Yc=new zt;let Jo=null,Ko=0,$o=0;const Pi=(1+Math.sqrt(5))/2,ms=1/Pi,Zc=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,Pi,ms),new O(0,Pi,-ms),new O(ms,0,Pi),new O(-ms,0,Pi),new O(Pi,ms,0),new O(-Pi,ms,0)];class jc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jo,Ko,$o),t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel();const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:or,format:An,colorSpace:Yn,depthBuffer:!1},s=Jc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d0(r)),this._blurMaterial=p0(r,t,e)}return s}_compileMaterial(t){const e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,jo)}_sceneToCubeUV(t,e,i,s){const a=new gn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Yc),h.toneMapping=li,h.autoClear=!1;const m=new Zn({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),g=new Re(new Mi,m);let _=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,_=!0):(m.color.copy(Yc),_=!0);for(let d=0;d<6;d++){const x=d%3;x===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):x===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const M=this._cubeSize;Gr(s,x*M,d>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Us||t.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$c()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Gr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,jo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Zc[(s-1)%Zc.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Re(this._lodPlanes[s],l),u=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ui-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Ui;p>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ui}`);const d=[];let x=0;for(let S=0;S<Ui;++S){const w=S/_,v=Math.exp(-w*w/2);d.push(v),S===0?x+=v:S<p&&(x+=2*v)}for(let S=0;S<d.length;S++)d[S]=d[S]/x;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;const E=this._sizeLods[s],P=3*E*(s>M-Ss?s-M+Ss:0),T=4*(this._cubeSize-E);Gr(e,P,T,3*E,2*E),c.setRenderTarget(e),c.render(f,jo)}}function d0(n){const t=[],e=[],i=[];let s=n;const r=n-Ss+1+qc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Ss?c=qc[o-n+Ss-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,g=6,_=3,p=2,d=1,x=new Float32Array(_*g*m),M=new Float32Array(p*g*m),E=new Float32Array(d*g*m);for(let T=0;T<m;T++){const S=T%3*2/3-1,w=T>2?0:-1,v=[S,w,0,S+2/3,w,0,S+2/3,w+1,0,S,w,0,S+2/3,w+1,0,S,w+1,0];x.set(v,_*g*T),M.set(u,p*g*T);const y=[T,T,T,T,T,T];E.set(y,d*g*T)}const P=new _e;P.setAttribute("position",new on(x,_)),P.setAttribute("uv",new on(M,p)),P.setAttribute("faceIndex",new on(E,d)),t.push(P),s>Ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Jc(n,t,e){const i=new ki(n,t,e);return i.texture.mapping=co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function p0(n,t,e){const i=new Float32Array(Ui),s=new O(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Kc(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function $c(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ta(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Ta(){return`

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
	`}function m0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===ca||c===la,h=c===Us||c===Ds;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new jc(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{const f=a.image;if(l&&f&&f.height>0||h&&f&&s(f)){e===null&&(e=new jc(n));const u=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function g0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){const s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function _0(n,t,e,i){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let p=0,d=_.length;p<d;p++)t.remove(_[p])}u.removeEventListener("dispose",o),delete s[u.id];const m=r.get(u);m&&(t.remove(m),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const g in u)t.update(u[g],n.ARRAY_BUFFER);const m=f.morphAttributes;for(const g in m){const _=m[g];for(let p=0,d=_.length;p<d;p++)t.update(_[p],n.ARRAY_BUFFER)}}function l(f){const u=[],m=f.index,g=f.attributes.position;let _=0;if(m!==null){const x=m.array;_=m.version;for(let M=0,E=x.length;M<E;M+=3){const P=x[M+0],T=x[M+1],S=x[M+2];u.push(P,T,T,S,S,P)}}else if(g!==void 0){const x=g.array;_=g.version;for(let M=0,E=x.length/3-1;M<E;M+=3){const P=M+0,T=M+1,S=M+2;u.push(P,T,T,S,S,P)}}else return;const p=new(jl(u)?nh:eh)(u,1);p.version=_;const d=r.get(f);d&&t.remove(d),r.set(f,p)}function h(f){const u=r.get(f);if(u){const m=f.index;m!==null&&u.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function v0(n,t,e,i){const s=i.isWebGL2;let r;function o(m){r=m}let a,c;function l(m){a=m.type,c=m.bytesPerElement}function h(m,g){n.drawElements(r,g,a,m*c),e.update(g,r,1)}function f(m,g,_){if(_===0)return;let p,d;if(s)p=n,d="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[d](r,g,a,m*c,_),e.update(g,r,_)}function u(m,g,_){if(_===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<_;d++)this.render(m[d]/c,g[d]);else{p.multiDrawElementsWEBGL(r,g,0,a,m,0,_);let d=0;for(let x=0;x<_;x++)d+=g[x];e.update(d,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=f,this.renderMultiDraw=u}function x0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function M0(n,t){return n[0]-t[0]}function y0(n,t){return Math.abs(t[1])-Math.abs(n[1])}function S0(n,t,e){const i={},s=new Float32Array(8),r=new WeakMap,o=new Ae,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,f){const u=l.morphTargetInfluences;if(t.isWebGL2===!0){const m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0;let _=r.get(h);if(_===void 0||_.count!==g){let U=function(){L.dispose(),r.delete(h),h.removeEventListener("dispose",U)};_!==void 0&&_.texture.dispose();const x=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],S=h.morphAttributes.color||[];let w=0;x===!0&&(w=1),M===!0&&(w=2),E===!0&&(w=3);let v=h.attributes.position.count*w,y=1;v>t.maxTextureSize&&(y=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const R=new Float32Array(v*y*4*g),L=new $l(R,v,y,g);L.type=si,L.needsUpdate=!0;const B=w*4;for(let I=0;I<g;I++){const N=P[I],W=T[I],k=S[I],V=v*y*4*I;for(let J=0;J<N.count;J++){const z=J*B;x===!0&&(o.fromBufferAttribute(N,J),R[V+z+0]=o.x,R[V+z+1]=o.y,R[V+z+2]=o.z,R[V+z+3]=0),M===!0&&(o.fromBufferAttribute(W,J),R[V+z+4]=o.x,R[V+z+5]=o.y,R[V+z+6]=o.z,R[V+z+7]=0),E===!0&&(o.fromBufferAttribute(k,J),R[V+z+8]=o.x,R[V+z+9]=o.y,R[V+z+10]=o.z,R[V+z+11]=k.itemSize===4?o.w:1)}}_={count:g,texture:L,size:new ct(v,y)},r.set(h,_),h.addEventListener("dispose",U)}let p=0;for(let x=0;x<u.length;x++)p+=u[x];const d=h.morphTargetsRelative?1:1-p;f.getUniforms().setValue(n,"morphTargetBaseInfluence",d),f.getUniforms().setValue(n,"morphTargetInfluences",u),f.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{const m=u===void 0?0:u.length;let g=i[h.id];if(g===void 0||g.length!==m){g=[];for(let M=0;M<m;M++)g[M]=[M,0];i[h.id]=g}for(let M=0;M<m;M++){const E=g[M];E[0]=M,E[1]=u[M]}g.sort(y0);for(let M=0;M<8;M++)M<m&&g[M][1]?(a[M][0]=g[M][0],a[M][1]=g[M][1]):(a[M][0]=Number.MAX_SAFE_INTEGER,a[M][1]=0);a.sort(M0);const _=h.morphAttributes.position,p=h.morphAttributes.normal;let d=0;for(let M=0;M<8;M++){const E=a[M],P=E[0],T=E[1];P!==Number.MAX_SAFE_INTEGER&&T?(_&&h.getAttribute("morphTarget"+M)!==_[P]&&h.setAttribute("morphTarget"+M,_[P]),p&&h.getAttribute("morphNormal"+M)!==p[P]&&h.setAttribute("morphNormal"+M,p[P]),s[M]=T,d+=T):(_&&h.hasAttribute("morphTarget"+M)===!0&&h.deleteAttribute("morphTarget"+M),p&&h.hasAttribute("morphNormal"+M)===!0&&h.deleteAttribute("morphNormal"+M),s[M]=0)}const x=h.morphTargetsRelative?1:1-d;f.getUniforms().setValue(n,"morphTargetBaseInfluence",x),f.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function E0(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class ch extends $e{constructor(t,e,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:Oi,h!==Oi&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Oi&&(i=ii),i===void 0&&h===Is&&(i=Fi),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ge,this.minFilter=c!==void 0?c:Ge,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const lh=new $e,hh=new ch(1,1);hh.compareFunction=ql;const uh=new $l,fh=new of,dh=new rh,Qc=[],tl=[],el=new Float32Array(16),nl=new Float32Array(9),il=new Float32Array(4);function zs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Qc[s];if(r===void 0&&(r=new Float32Array(s),Qc[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Se(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function uo(n,t){let e=tl[t];e===void 0&&(e=new Int32Array(t),tl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function b0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function T0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2fv(this.addr,t),Se(e,t)}}function w0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;n.uniform3fv(this.addr,t),Se(e,t)}}function A0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4fv(this.addr,t),Se(e,t)}}function R0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,i))return;il.set(i),n.uniformMatrix2fv(this.addr,!1,il),Se(e,i)}}function C0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,i))return;nl.set(i),n.uniformMatrix3fv(this.addr,!1,nl),Se(e,i)}}function P0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,i))return;el.set(i),n.uniformMatrix4fv(this.addr,!1,el),Se(e,i)}}function L0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function U0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2iv(this.addr,t),Se(e,t)}}function D0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;n.uniform3iv(this.addr,t),Se(e,t)}}function I0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4iv(this.addr,t),Se(e,t)}}function N0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function F0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2uiv(this.addr,t),Se(e,t)}}function O0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;n.uniform3uiv(this.addr,t),Se(e,t)}}function B0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4uiv(this.addr,t),Se(e,t)}}function z0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);const r=this.type===n.SAMPLER_2D_SHADOW?hh:lh;e.setTexture2D(t||r,s)}function G0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||fh,s)}function H0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||dh,s)}function k0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||uh,s)}function V0(n){switch(n){case 5126:return b0;case 35664:return T0;case 35665:return w0;case 35666:return A0;case 35674:return R0;case 35675:return C0;case 35676:return P0;case 5124:case 35670:return L0;case 35667:case 35671:return U0;case 35668:case 35672:return D0;case 35669:case 35673:return I0;case 5125:return N0;case 36294:return F0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return z0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return k0}}function W0(n,t){n.uniform1fv(this.addr,t)}function X0(n,t){const e=zs(t,this.size,2);n.uniform2fv(this.addr,e)}function q0(n,t){const e=zs(t,this.size,3);n.uniform3fv(this.addr,e)}function Y0(n,t){const e=zs(t,this.size,4);n.uniform4fv(this.addr,e)}function Z0(n,t){const e=zs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function j0(n,t){const e=zs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function J0(n,t){const e=zs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function K0(n,t){n.uniform1iv(this.addr,t)}function $0(n,t){n.uniform2iv(this.addr,t)}function Q0(n,t){n.uniform3iv(this.addr,t)}function tm(n,t){n.uniform4iv(this.addr,t)}function em(n,t){n.uniform1uiv(this.addr,t)}function nm(n,t){n.uniform2uiv(this.addr,t)}function im(n,t){n.uniform3uiv(this.addr,t)}function sm(n,t){n.uniform4uiv(this.addr,t)}function rm(n,t,e){const i=this.cache,s=t.length,r=uo(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||lh,r[o])}function om(n,t,e){const i=this.cache,s=t.length,r=uo(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||fh,r[o])}function am(n,t,e){const i=this.cache,s=t.length,r=uo(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||dh,r[o])}function cm(n,t,e){const i=this.cache,s=t.length,r=uo(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||uh,r[o])}function lm(n){switch(n){case 5126:return W0;case 35664:return X0;case 35665:return q0;case 35666:return Y0;case 35674:return Z0;case 35675:return j0;case 35676:return J0;case 5124:case 35670:return K0;case 35667:case 35671:return $0;case 35668:case 35672:return Q0;case 35669:case 35673:return tm;case 5125:return em;case 36294:return nm;case 36295:return im;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return am;case 36289:case 36303:case 36311:case 36292:return cm}}class hm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=V0(e.type)}}class um{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lm(e.type)}}class fm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Qo=/(\w+)(\])?(\[|\.)?/g;function sl(n,t){n.seq.push(t),n.map[t.id]=t}function dm(n,t,e){const i=n.name,s=i.length;for(Qo.lastIndex=0;;){const r=Qo.exec(i),o=Qo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){sl(e,l===void 0?new hm(a,n,t):new um(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new fm(a),sl(e,f)),e=f}}}class Zr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);dm(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function rl(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const pm=37297;let mm=0;function gm(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function _m(n){const t=ee.getPrimaries(ee.workingColorSpace),e=ee.getPrimaries(n);let i;switch(t===e?i="":t===Qr&&e===$r?i="LinearDisplayP3ToLinearSRGB":t===$r&&e===Qr&&(i="LinearSRGBToLinearDisplayP3"),n){case Yn:case ho:return[i,"LinearTransferOETF"];case Me:case Sa:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function ol(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+gm(n.getShaderSource(t),o)}else return s}function vm(n,t){const e=_m(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function xm(n,t){let e;switch(t){case mu:e="Linear";break;case gu:e="Reinhard";break;case _u:e="OptimizedCineon";break;case vu:e="ACESFilmic";break;case Mu:e="AgX";break;case xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Mm(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Es).join(`
`)}function ym(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Es).join(`
`)}function Sm(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Em(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Es(n){return n!==""}function al(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const bm=/^[ \t]*#include +<([\w\d./]+)>/gm;function pa(n){return n.replace(bm,wm)}const Tm=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function wm(n,t){let e=kt[t];if(e===void 0){const i=Tm.get(t);if(i!==void 0)e=kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return pa(e)}const Am=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ll(n){return n.replace(Am,Rm)}function Rm(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hl(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Cm(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Fl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Pm(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Us:case Ds:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Lm(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ds&&(t="ENVMAP_MODE_REFRACTION"),t}function Um(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ao:t="ENVMAP_BLENDING_MULTIPLY";break;case du:t="ENVMAP_BLENDING_MIX";break;case pu:t="ENVMAP_BLENDING_ADD";break}return t}function Dm(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Im(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Cm(e),l=Pm(e),h=Lm(e),f=Um(e),u=Dm(e),m=e.isWebGL2?"":Mm(e),g=ym(e),_=Sm(r),p=s.createProgram();let d,x,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Es).join(`
`),d.length>0&&(d+=`
`),x=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Es).join(`
`),x.length>0&&(x+=`
`)):(d=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),x=[m,hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?kt.tonemapping_pars_fragment:"",e.toneMapping!==li?xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,vm("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),o=pa(o),o=al(o,e),o=cl(o,e),a=pa(a),a=al(a,e),a=cl(a,e),o=ll(o),a=ll(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,x=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const E=M+d+o,P=M+x+a,T=rl(s,s.VERTEX_SHADER,E),S=rl(s,s.FRAGMENT_SHADER,P);s.attachShader(p,T),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(L){if(n.debug.checkShaderErrors){const B=s.getProgramInfoLog(p).trim(),U=s.getShaderInfoLog(T).trim(),I=s.getShaderInfoLog(S).trim();let N=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,T,S);else{const k=ol(s,T,"vertex"),V=ol(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+B+`
`+k+`
`+V)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(U===""||I==="")&&(W=!1);W&&(L.diagnostics={runnable:N,programLog:B,vertexShader:{log:U,prefix:d},fragmentShader:{log:I,prefix:x}})}s.deleteShader(T),s.deleteShader(S),v=new Zr(s,p),y=Em(s,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,pm)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mm++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=S,this}let Nm=0;class Fm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Om(t),e.set(t,i)),i}}class Om{constructor(t){this.id=Nm++,this.code=t,this.usedTimes=0}}function Bm(n,t,e,i,s,r,o){const a=new Ql,c=new Fm,l=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,u=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return v===0?"uv":`uv${v}`}function p(v,y,R,L,B){const U=L.fog,I=B.geometry,N=v.isMeshStandardMaterial?L.environment:null,W=(v.isMeshStandardMaterial?e:t).get(v.envMap||N),k=W&&W.mapping===co?W.image.height:null,V=g[v.type];v.precision!==null&&(m=s.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));const J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,z=J!==void 0?J.length:0;let et=0;I.morphAttributes.position!==void 0&&(et=1),I.morphAttributes.normal!==void 0&&(et=2),I.morphAttributes.color!==void 0&&(et=3);let X,j,it,gt;if(V){const Ee=Un[V];X=Ee.vertexShader,j=Ee.fragmentShader}else X=v.vertexShader,j=v.fragmentShader,c.update(v),it=c.getVertexShaderID(v),gt=c.getFragmentShaderID(v);const lt=n.getRenderTarget(),xt=B.isInstancedMesh===!0,Et=B.isBatchedMesh===!0,yt=!!v.map,wt=!!v.matcap,D=!!W,ht=!!v.aoMap,Q=!!v.lightMap,ot=!!v.bumpMap,$=!!v.normalMap,At=!!v.displacementMap,dt=!!v.emissiveMap,A=!!v.metalnessMap,b=!!v.roughnessMap,G=v.anisotropy>0,rt=v.clearcoat>0,st=v.iridescence>0,nt=v.sheen>0,bt=v.transmission>0,vt=G&&!!v.anisotropyMap,St=rt&&!!v.clearcoatMap,Dt=rt&&!!v.clearcoatNormalMap,tt=rt&&!!v.clearcoatRoughnessMap,q=st&&!!v.iridescenceMap,Rt=st&&!!v.iridescenceThicknessMap,It=nt&&!!v.sheenColorMap,Tt=nt&&!!v.sheenRoughnessMap,mt=!!v.specularMap,_t=!!v.specularColorMap,Lt=!!v.specularIntensityMap,Nt=bt&&!!v.transmissionMap,Zt=bt&&!!v.thicknessMap,Bt=!!v.gradientMap,at=!!v.alphaMap,F=v.alphaTest>0,ft=!!v.alphaHash,ut=!!v.extensions,Pt=!!I.attributes.uv1,Ct=!!I.attributes.uv2,jt=!!I.attributes.uv3;let Jt=li;return v.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Jt=n.toneMapping),{isWebGL2:h,shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:X,fragmentShader:j,defines:v.defines,customVertexShaderID:it,customFragmentShaderID:gt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:Et,instancing:xt,instancingColor:xt&&B.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:lt===null?n.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Yn,map:yt,matcap:wt,envMap:D,envMapMode:D&&W.mapping,envMapCubeUVHeight:k,aoMap:ht,lightMap:Q,bumpMap:ot,normalMap:$,displacementMap:u&&At,emissiveMap:dt,normalMapObjectSpace:$&&v.normalMapType===Uu,normalMapTangentSpace:$&&v.normalMapType===lo,metalnessMap:A,roughnessMap:b,anisotropy:G,anisotropyMap:vt,clearcoat:rt,clearcoatMap:St,clearcoatNormalMap:Dt,clearcoatRoughnessMap:tt,iridescence:st,iridescenceMap:q,iridescenceThicknessMap:Rt,sheen:nt,sheenColorMap:It,sheenRoughnessMap:Tt,specularMap:mt,specularColorMap:_t,specularIntensityMap:Lt,transmission:bt,transmissionMap:Nt,thicknessMap:Zt,gradientMap:Bt,opaque:v.transparent===!1&&v.blending===Cs,alphaMap:at,alphaTest:F,alphaHash:ft,combine:v.combine,mapUv:yt&&_(v.map.channel),aoMapUv:ht&&_(v.aoMap.channel),lightMapUv:Q&&_(v.lightMap.channel),bumpMapUv:ot&&_(v.bumpMap.channel),normalMapUv:$&&_(v.normalMap.channel),displacementMapUv:At&&_(v.displacementMap.channel),emissiveMapUv:dt&&_(v.emissiveMap.channel),metalnessMapUv:A&&_(v.metalnessMap.channel),roughnessMapUv:b&&_(v.roughnessMap.channel),anisotropyMapUv:vt&&_(v.anisotropyMap.channel),clearcoatMapUv:St&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:It&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&_(v.sheenRoughnessMap.channel),specularMapUv:mt&&_(v.specularMap.channel),specularColorMapUv:_t&&_(v.specularColorMap.channel),specularIntensityMapUv:Lt&&_(v.specularIntensityMap.channel),transmissionMapUv:Nt&&_(v.transmissionMap.channel),thicknessMapUv:Zt&&_(v.thicknessMap.channel),alphaMapUv:at&&_(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&($||G),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUv1s:Pt,vertexUv2s:Ct,vertexUv3s:jt,pointsUvs:B.isPoints===!0&&!!I.attributes.uv&&(yt||at),fog:!!U,useFog:v.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:B.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:et,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Jt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:yt&&v.map.isVideoTexture===!0&&ee.getTransfer(v.map.colorSpace)===se,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ze,flipSided:v.side===We,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:ut&&v.extensions.derivatives===!0,extensionFragDepth:ut&&v.extensions.fragDepth===!0,extensionDrawBuffers:ut&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:ut&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ut&&v.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function d(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)y.push(R),y.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(x(y,v),M(y,v),y.push(n.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function x(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function M(v,y){a.disableAll(),y.isWebGL2&&a.enable(0),y.supportsVertexTextures&&a.enable(1),y.instancing&&a.enable(2),y.instancingColor&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.skinning&&a.enable(4),y.morphTargets&&a.enable(5),y.morphNormals&&a.enable(6),y.morphColors&&a.enable(7),y.premultipliedAlpha&&a.enable(8),y.shadowMapEnabled&&a.enable(9),y.useLegacyLights&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function E(v){const y=g[v.type];let R;if(y){const L=Un[y];R=Mf.clone(L.uniforms)}else R=v.uniforms;return R}function P(v,y){let R;for(let L=0,B=l.length;L<B;L++){const U=l[L];if(U.cacheKey===y){R=U,++R.usedTimes;break}}return R===void 0&&(R=new Im(n,y,v,r),l.push(R)),R}function T(v){if(--v.usedTimes===0){const y=l.indexOf(v);l[y]=l[l.length-1],l.pop(),v.destroy()}}function S(v){c.remove(v)}function w(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:E,acquireProgram:P,releaseProgram:T,releaseShaderCache:S,programs:l,dispose:w}}function zm(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Gm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ul(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function fl(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,m,g,_,p){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},n[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=m,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=_,d.group=p),t++,d}function a(f,u,m,g,_,p){const d=o(f,u,m,g,_,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):e.push(d)}function c(f,u,m,g,_,p){const d=o(f,u,m,g,_,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,u){e.length>1&&e.sort(f||Gm),i.length>1&&i.sort(u||ul),s.length>1&&s.sort(u||ul)}function h(){for(let f=t,u=n.length;f<u;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Hm(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new fl,n.set(i,[o])):s>=r.length?(o=new fl,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function km(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new zt};break;case"SpotLight":e={position:new O,direction:new O,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Vm(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Wm=0;function Xm(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function qm(n,t){const e=new km,i=Vm(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new O);const r=new O,o=new re,a=new re;function c(h,f){let u=0,m=0,g=0;for(let L=0;L<9;L++)s.probe[L].set(0,0,0);let _=0,p=0,d=0,x=0,M=0,E=0,P=0,T=0,S=0,w=0,v=0;h.sort(Xm);const y=f===!0?Math.PI:1;for(let L=0,B=h.length;L<B;L++){const U=h[L],I=U.color,N=U.intensity,W=U.distance,k=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=I.r*N*y,m+=I.g*N*y,g+=I.b*N*y;else if(U.isLightProbe){for(let V=0;V<9;V++)s.probe[V].addScaledVector(U.sh.coefficients[V],N);v++}else if(U.isDirectionalLight){const V=e.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity*y),U.castShadow){const J=U.shadow,z=i.get(U);z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,s.directionalShadow[_]=z,s.directionalShadowMap[_]=k,s.directionalShadowMatrix[_]=U.shadow.matrix,E++}s.directional[_]=V,_++}else if(U.isSpotLight){const V=e.get(U);V.position.setFromMatrixPosition(U.matrixWorld),V.color.copy(I).multiplyScalar(N*y),V.distance=W,V.coneCos=Math.cos(U.angle),V.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),V.decay=U.decay,s.spot[d]=V;const J=U.shadow;if(U.map&&(s.spotLightMap[S]=U.map,S++,J.updateMatrices(U),U.castShadow&&w++),s.spotLightMatrix[d]=J.matrix,U.castShadow){const z=i.get(U);z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,s.spotShadow[d]=z,s.spotShadowMap[d]=k,T++}d++}else if(U.isRectAreaLight){const V=e.get(U);V.color.copy(I).multiplyScalar(N),V.halfWidth.set(U.width*.5,0,0),V.halfHeight.set(0,U.height*.5,0),s.rectArea[x]=V,x++}else if(U.isPointLight){const V=e.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity*y),V.distance=U.distance,V.decay=U.decay,U.castShadow){const J=U.shadow,z=i.get(U);z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,z.shadowCameraNear=J.camera.near,z.shadowCameraFar=J.camera.far,s.pointShadow[p]=z,s.pointShadowMap[p]=k,s.pointShadowMatrix[p]=U.shadow.matrix,P++}s.point[p]=V,p++}else if(U.isHemisphereLight){const V=e.get(U);V.skyColor.copy(U.color).multiplyScalar(N*y),V.groundColor.copy(U.groundColor).multiplyScalar(N*y),s.hemi[M]=V,M++}}x>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=m,s.ambient[2]=g;const R=s.hash;(R.directionalLength!==_||R.pointLength!==p||R.spotLength!==d||R.rectAreaLength!==x||R.hemiLength!==M||R.numDirectionalShadows!==E||R.numPointShadows!==P||R.numSpotShadows!==T||R.numSpotMaps!==S||R.numLightProbes!==v)&&(s.directional.length=_,s.spot.length=d,s.rectArea.length=x,s.point.length=p,s.hemi.length=M,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=T+S-w,s.spotLightMap.length=S,s.numSpotLightShadowsWithMaps=w,s.numLightProbes=v,R.directionalLength=_,R.pointLength=p,R.spotLength=d,R.rectAreaLength=x,R.hemiLength=M,R.numDirectionalShadows=E,R.numPointShadows=P,R.numSpotShadows=T,R.numSpotMaps=S,R.numLightProbes=v,s.version=Wm++)}function l(h,f){let u=0,m=0,g=0,_=0,p=0;const d=f.matrixWorldInverse;for(let x=0,M=h.length;x<M;x++){const E=h[x];if(E.isDirectionalLight){const P=s.directional[u];P.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(d),u++}else if(E.isSpotLight){const P=s.spot[g];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(d),P.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(d),g++}else if(E.isRectAreaLight){const P=s.rectArea[_];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(d),a.identity(),o.copy(E.matrixWorld),o.premultiply(d),a.extractRotation(o),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){const P=s.point[m];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(d),m++}else if(E.isHemisphereLight){const P=s.hemi[p];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(d),p++}}}return{setup:c,setupView:l,state:s}}function dl(n,t){const e=new qm(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(f){i.push(f)}function a(f){s.push(f)}function c(f){e.setup(i,f)}function l(f){e.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Ym(n,t){let e=new WeakMap;function i(r,o=0){const a=e.get(r);let c;return a===void 0?(c=new dl(n,t),e.set(r,[c])):o>=a.length?(c=new dl(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}class Zm extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jm extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Jm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Km=`uniform sampler2D shadow_pass;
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
}`;function $m(n,t,e){let i=new ba;const s=new ct,r=new ct,o=new Ae,a=new Zm({depthPacking:Lu}),c=new jm,l={},h=e.maxTextureSize,f={[pi]:We,[We]:pi,[Ze]:Ze},u=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Jm,fragmentShader:Km}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const g=new _e;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Re(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nl;let d=this.type;this.render=function(T,S,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const v=n.getRenderTarget(),y=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ci),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const B=d!==Vn&&this.type===Vn,U=d===Vn&&this.type!==Vn;for(let I=0,N=T.length;I<N;I++){const W=T[I],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const V=k.getFrameExtents();if(s.multiply(V),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,k.mapSize.y=r.y)),k.map===null||B===!0||U===!0){const z=this.type!==Vn?{minFilter:Ge,magFilter:Ge}:{};k.map!==null&&k.map.dispose(),k.map=new ki(s.x,s.y,z),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const J=k.getViewportCount();for(let z=0;z<J;z++){const et=k.getViewport(z);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),L.viewport(o),k.updateMatrices(W,z),i=k.getFrustum(),E(S,w,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===Vn&&x(k,w),k.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(v,y,R)};function x(T,S){const w=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ki(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(S,null,w,u,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(S,null,w,m,_,null)}function M(T,S,w,v){let y=null;const R=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=w.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const L=y.uuid,B=S.uuid;let U=l[L];U===void 0&&(U={},l[L]=U);let I=U[B];I===void 0&&(I=y.clone(),U[B]=I,S.addEventListener("dispose",P)),y=I}if(y.visible=S.visible,y.wireframe=S.wireframe,v===Vn?y.side=S.shadowSide!==null?S.shadowSide:S.side:y.side=S.shadowSide!==null?S.shadowSide:f[S.side],y.alphaMap=S.alphaMap,y.alphaTest=S.alphaTest,y.map=S.map,y.clipShadows=S.clipShadows,y.clippingPlanes=S.clippingPlanes,y.clipIntersection=S.clipIntersection,y.displacementMap=S.displacementMap,y.displacementScale=S.displacementScale,y.displacementBias=S.displacementBias,y.wireframeLinewidth=S.wireframeLinewidth,y.linewidth=S.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=n.properties.get(y);L.light=w}return y}function E(T,S,w,v,y){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Vn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const B=t.update(T),U=T.material;if(Array.isArray(U)){const I=B.groups;for(let N=0,W=I.length;N<W;N++){const k=I[N],V=U[k.materialIndex];if(V&&V.visible){const J=M(T,V,v,y);T.onBeforeShadow(n,T,S,w,B,J,k),n.renderBufferDirect(w,null,B,J,T,k),T.onAfterShadow(n,T,S,w,B,J,k)}}}else if(U.visible){const I=M(T,U,v,y);T.onBeforeShadow(n,T,S,w,B,I,null),n.renderBufferDirect(w,null,B,I,T,null),T.onAfterShadow(n,T,S,w,B,I,null)}}const L=T.children;for(let B=0,U=L.length;B<U;B++)E(L[B],S,w,v,y)}function P(T){T.target.removeEventListener("dispose",P);for(const w in l){const v=l[w],y=T.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}function Qm(n,t,e){const i=e.isWebGL2;function s(){let F=!1;const ft=new Ae;let ut=null;const Pt=new Ae(0,0,0,0);return{setMask:function(Ct){ut!==Ct&&!F&&(n.colorMask(Ct,Ct,Ct,Ct),ut=Ct)},setLocked:function(Ct){F=Ct},setClear:function(Ct,jt,Jt,ce,Ee){Ee===!0&&(Ct*=ce,jt*=ce,Jt*=ce),ft.set(Ct,jt,Jt,ce),Pt.equals(ft)===!1&&(n.clearColor(Ct,jt,Jt,ce),Pt.copy(ft))},reset:function(){F=!1,ut=null,Pt.set(-1,0,0,0)}}}function r(){let F=!1,ft=null,ut=null,Pt=null;return{setTest:function(Ct){Ct?Et(n.DEPTH_TEST):yt(n.DEPTH_TEST)},setMask:function(Ct){ft!==Ct&&!F&&(n.depthMask(Ct),ft=Ct)},setFunc:function(Ct){if(ut!==Ct){switch(Ct){case ou:n.depthFunc(n.NEVER);break;case au:n.depthFunc(n.ALWAYS);break;case cu:n.depthFunc(n.LESS);break;case Jr:n.depthFunc(n.LEQUAL);break;case lu:n.depthFunc(n.EQUAL);break;case hu:n.depthFunc(n.GEQUAL);break;case uu:n.depthFunc(n.GREATER);break;case fu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=Ct}},setLocked:function(Ct){F=Ct},setClear:function(Ct){Pt!==Ct&&(n.clearDepth(Ct),Pt=Ct)},reset:function(){F=!1,ft=null,ut=null,Pt=null}}}function o(){let F=!1,ft=null,ut=null,Pt=null,Ct=null,jt=null,Jt=null,ce=null,Ee=null;return{setTest:function(te){F||(te?Et(n.STENCIL_TEST):yt(n.STENCIL_TEST))},setMask:function(te){ft!==te&&!F&&(n.stencilMask(te),ft=te)},setFunc:function(te,Oe,Pn){(ut!==te||Pt!==Oe||Ct!==Pn)&&(n.stencilFunc(te,Oe,Pn),ut=te,Pt=Oe,Ct=Pn)},setOp:function(te,Oe,Pn){(jt!==te||Jt!==Oe||ce!==Pn)&&(n.stencilOp(te,Oe,Pn),jt=te,Jt=Oe,ce=Pn)},setLocked:function(te){F=te},setClear:function(te){Ee!==te&&(n.clearStencil(te),Ee=te)},reset:function(){F=!1,ft=null,ut=null,Pt=null,Ct=null,jt=null,Jt=null,ce=null,Ee=null}}}const a=new s,c=new r,l=new o,h=new WeakMap,f=new WeakMap;let u={},m={},g=new WeakMap,_=[],p=null,d=!1,x=null,M=null,E=null,P=null,T=null,S=null,w=null,v=new zt(0,0,0),y=0,R=!1,L=null,B=null,U=null,I=null,N=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,V=0;const J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(J)[1]),k=V>=1):J.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),k=V>=2);let z=null,et={};const X=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),it=new Ae().fromArray(X),gt=new Ae().fromArray(j);function lt(F,ft,ut,Pt){const Ct=new Uint8Array(4),jt=n.createTexture();n.bindTexture(F,jt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<ut;Jt++)i&&(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)?n.texImage3D(ft,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,Ct):n.texImage2D(ft+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ct);return jt}const xt={};xt[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),xt[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(xt[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xt[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Et(n.DEPTH_TEST),c.setFunc(Jr),dt(!1),A(Za),Et(n.CULL_FACE),$(ci);function Et(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function yt(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function wt(F,ft){return m[F]!==ft?(n.bindFramebuffer(F,ft),m[F]=ft,i&&(F===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=ft),F===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=ft)),!0):!1}function D(F,ft){let ut=_,Pt=!1;if(F)if(ut=g.get(ft),ut===void 0&&(ut=[],g.set(ft,ut)),F.isWebGLMultipleRenderTargets){const Ct=F.texture;if(ut.length!==Ct.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let jt=0,Jt=Ct.length;jt<Jt;jt++)ut[jt]=n.COLOR_ATTACHMENT0+jt;ut.length=Ct.length,Pt=!0}}else ut[0]!==n.COLOR_ATTACHMENT0&&(ut[0]=n.COLOR_ATTACHMENT0,Pt=!0);else ut[0]!==n.BACK&&(ut[0]=n.BACK,Pt=!0);Pt&&(e.isWebGL2?n.drawBuffers(ut):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ut))}function ht(F){return p!==F?(n.useProgram(F),p=F,!0):!1}const Q={[Li]:n.FUNC_ADD,[Xh]:n.FUNC_SUBTRACT,[qh]:n.FUNC_REVERSE_SUBTRACT};if(i)Q[$a]=n.MIN,Q[Qa]=n.MAX;else{const F=t.get("EXT_blend_minmax");F!==null&&(Q[$a]=F.MIN_EXT,Q[Qa]=F.MAX_EXT)}const ot={[Yh]:n.ZERO,[Zh]:n.ONE,[jh]:n.SRC_COLOR,[oa]:n.SRC_ALPHA,[eu]:n.SRC_ALPHA_SATURATE,[Qh]:n.DST_COLOR,[Kh]:n.DST_ALPHA,[Jh]:n.ONE_MINUS_SRC_COLOR,[aa]:n.ONE_MINUS_SRC_ALPHA,[tu]:n.ONE_MINUS_DST_COLOR,[$h]:n.ONE_MINUS_DST_ALPHA,[nu]:n.CONSTANT_COLOR,[iu]:n.ONE_MINUS_CONSTANT_COLOR,[su]:n.CONSTANT_ALPHA,[ru]:n.ONE_MINUS_CONSTANT_ALPHA};function $(F,ft,ut,Pt,Ct,jt,Jt,ce,Ee,te){if(F===ci){d===!0&&(yt(n.BLEND),d=!1);return}if(d===!1&&(Et(n.BLEND),d=!0),F!==Wh){if(F!==x||te!==R){if((M!==Li||T!==Li)&&(n.blendEquation(n.FUNC_ADD),M=Li,T=Li),te)switch(F){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ja:n.blendFunc(n.ONE,n.ONE);break;case Ja:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ka:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ja:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ja:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ka:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}E=null,P=null,S=null,w=null,v.set(0,0,0),y=0,x=F,R=te}return}Ct=Ct||ft,jt=jt||ut,Jt=Jt||Pt,(ft!==M||Ct!==T)&&(n.blendEquationSeparate(Q[ft],Q[Ct]),M=ft,T=Ct),(ut!==E||Pt!==P||jt!==S||Jt!==w)&&(n.blendFuncSeparate(ot[ut],ot[Pt],ot[jt],ot[Jt]),E=ut,P=Pt,S=jt,w=Jt),(ce.equals(v)===!1||Ee!==y)&&(n.blendColor(ce.r,ce.g,ce.b,Ee),v.copy(ce),y=Ee),x=F,R=!1}function At(F,ft){F.side===Ze?yt(n.CULL_FACE):Et(n.CULL_FACE);let ut=F.side===We;ft&&(ut=!ut),dt(ut),F.blending===Cs&&F.transparent===!1?$(ci):$(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),c.setFunc(F.depthFunc),c.setTest(F.depthTest),c.setMask(F.depthWrite),a.setMask(F.colorWrite);const Pt=F.stencilWrite;l.setTest(Pt),Pt&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),G(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Et(n.SAMPLE_ALPHA_TO_COVERAGE):yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(F){L!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),L=F)}function A(F){F!==kh?(Et(n.CULL_FACE),F!==B&&(F===Za?n.cullFace(n.BACK):F===Vh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):yt(n.CULL_FACE),B=F}function b(F){F!==U&&(k&&n.lineWidth(F),U=F)}function G(F,ft,ut){F?(Et(n.POLYGON_OFFSET_FILL),(I!==ft||N!==ut)&&(n.polygonOffset(ft,ut),I=ft,N=ut)):yt(n.POLYGON_OFFSET_FILL)}function rt(F){F?Et(n.SCISSOR_TEST):yt(n.SCISSOR_TEST)}function st(F){F===void 0&&(F=n.TEXTURE0+W-1),z!==F&&(n.activeTexture(F),z=F)}function nt(F,ft,ut){ut===void 0&&(z===null?ut=n.TEXTURE0+W-1:ut=z);let Pt=et[ut];Pt===void 0&&(Pt={type:void 0,texture:void 0},et[ut]=Pt),(Pt.type!==F||Pt.texture!==ft)&&(z!==ut&&(n.activeTexture(ut),z=ut),n.bindTexture(F,ft||xt[F]),Pt.type=F,Pt.texture=ft)}function bt(){const F=et[z];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function vt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(F){it.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),it.copy(F))}function Nt(F){gt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),gt.copy(F))}function Zt(F,ft){let ut=f.get(ft);ut===void 0&&(ut=new WeakMap,f.set(ft,ut));let Pt=ut.get(F);Pt===void 0&&(Pt=n.getUniformBlockIndex(ft,F.name),ut.set(F,Pt))}function Bt(F,ft){const Pt=f.get(ft).get(F);h.get(ft)!==Pt&&(n.uniformBlockBinding(ft,Pt,F.__bindingPointIndex),h.set(ft,Pt))}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},z=null,et={},m={},g=new WeakMap,_=[],p=null,d=!1,x=null,M=null,E=null,P=null,T=null,S=null,w=null,v=new zt(0,0,0),y=0,R=!1,L=null,B=null,U=null,I=null,N=null,it.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Et,disable:yt,bindFramebuffer:wt,drawBuffers:D,useProgram:ht,setBlending:$,setMaterial:At,setFlipSided:dt,setCullFace:A,setLineWidth:b,setPolygonOffset:G,setScissorTest:rt,activeTexture:st,bindTexture:nt,unbindTexture:bt,compressedTexImage2D:vt,compressedTexImage3D:St,texImage2D:mt,texImage3D:_t,updateUBOMapping:Zt,uniformBlockBinding:Bt,texStorage2D:It,texStorage3D:Tt,texSubImage2D:Dt,texSubImage3D:tt,compressedTexSubImage2D:q,compressedTexSubImage3D:Rt,scissor:Lt,viewport:Nt,reset:at}}function tg(n,t,e,i,s,r,o){const a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let f;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return m?new OffscreenCanvas(A,b):no("canvas")}function _(A,b,G,rt){let st=1;if((A.width>rt||A.height>rt)&&(st=rt/Math.max(A.width,A.height)),st<1||b===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){const nt=b?eo:Math.floor,bt=nt(st*A.width),vt=nt(st*A.height);f===void 0&&(f=g(bt,vt));const St=G?g(bt,vt):f;return St.width=bt,St.height=vt,St.getContext("2d").drawImage(A,0,0,bt,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+bt+"x"+vt+")."),St}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function p(A){return da(A.width)&&da(A.height)}function d(A){return a?!1:A.wrapS!==wn||A.wrapT!==wn||A.minFilter!==Ge&&A.minFilter!==mn}function x(A,b){return A.generateMipmaps&&b&&A.minFilter!==Ge&&A.minFilter!==mn}function M(A){n.generateMipmap(A)}function E(A,b,G,rt,st=!1){if(a===!1)return b;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let nt=b;if(b===n.RED&&(G===n.FLOAT&&(nt=n.R32F),G===n.HALF_FLOAT&&(nt=n.R16F),G===n.UNSIGNED_BYTE&&(nt=n.R8)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(nt=n.R8UI),G===n.UNSIGNED_SHORT&&(nt=n.R16UI),G===n.UNSIGNED_INT&&(nt=n.R32UI),G===n.BYTE&&(nt=n.R8I),G===n.SHORT&&(nt=n.R16I),G===n.INT&&(nt=n.R32I)),b===n.RG&&(G===n.FLOAT&&(nt=n.RG32F),G===n.HALF_FLOAT&&(nt=n.RG16F),G===n.UNSIGNED_BYTE&&(nt=n.RG8)),b===n.RGBA){const bt=st?Kr:ee.getTransfer(rt);G===n.FLOAT&&(nt=n.RGBA32F),G===n.HALF_FLOAT&&(nt=n.RGBA16F),G===n.UNSIGNED_BYTE&&(nt=bt===se?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function P(A,b,G){return x(A,G)===!0||A.isFramebufferTexture&&A.minFilter!==Ge&&A.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function T(A){return A===Ge||A===tc||A===wo?n.NEAREST:n.LINEAR}function S(A){const b=A.target;b.removeEventListener("dispose",S),v(b),b.isVideoTexture&&h.delete(b)}function w(A){const b=A.target;b.removeEventListener("dispose",w),R(b)}function v(A){const b=i.get(A);if(b.__webglInit===void 0)return;const G=A.source,rt=u.get(G);if(rt){const st=rt[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&y(A),Object.keys(rt).length===0&&u.delete(G)}i.remove(A)}function y(A){const b=i.get(A);n.deleteTexture(b.__webglTexture);const G=A.source,rt=u.get(G);delete rt[b.__cacheKey],o.memory.textures--}function R(A){const b=A.texture,G=i.get(A),rt=i.get(b);if(rt.__webglTexture!==void 0&&(n.deleteTexture(rt.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(G.__webglFramebuffer[st]))for(let nt=0;nt<G.__webglFramebuffer[st].length;nt++)n.deleteFramebuffer(G.__webglFramebuffer[st][nt]);else n.deleteFramebuffer(G.__webglFramebuffer[st]);G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer[st])}else{if(Array.isArray(G.__webglFramebuffer))for(let st=0;st<G.__webglFramebuffer.length;st++)n.deleteFramebuffer(G.__webglFramebuffer[st]);else n.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&n.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let st=0;st<G.__webglColorRenderbuffer.length;st++)G.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(G.__webglColorRenderbuffer[st]);G.__webglDepthRenderbuffer&&n.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let st=0,nt=b.length;st<nt;st++){const bt=i.get(b[st]);bt.__webglTexture&&(n.deleteTexture(bt.__webglTexture),o.memory.textures--),i.remove(b[st])}i.remove(b),i.remove(A)}let L=0;function B(){L=0}function U(){const A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function I(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function N(A,b){const G=i.get(A);if(A.isVideoTexture&&At(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){const rt=A.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(G,A,b);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function W(A,b){const G=i.get(A);if(A.version>0&&G.__version!==A.version){it(G,A,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function k(A,b){const G=i.get(A);if(A.version>0&&G.__version!==A.version){it(G,A,b);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function V(A,b){const G=i.get(A);if(A.version>0&&G.__version!==A.version){gt(G,A,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}const J={[ha]:n.REPEAT,[wn]:n.CLAMP_TO_EDGE,[ua]:n.MIRRORED_REPEAT},z={[Ge]:n.NEAREST,[tc]:n.NEAREST_MIPMAP_NEAREST,[wo]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[yu]:n.LINEAR_MIPMAP_NEAREST,[rr]:n.LINEAR_MIPMAP_LINEAR},et={[Du]:n.NEVER,[zu]:n.ALWAYS,[Iu]:n.LESS,[ql]:n.LEQUAL,[Nu]:n.EQUAL,[Bu]:n.GEQUAL,[Fu]:n.GREATER,[Ou]:n.NOTEQUAL};function X(A,b,G){if(G?(n.texParameteri(A,n.TEXTURE_WRAP_S,J[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,J[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,J[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,z[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,z[b.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==wn||b.wrapT!==wn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,T(b.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,T(b.minFilter)),b.minFilter!==Ge&&b.minFilter!==mn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const rt=t.get("EXT_texture_filter_anisotropic");if(b.magFilter===Ge||b.minFilter!==wo&&b.minFilter!==rr||b.type===si&&t.has("OES_texture_float_linear")===!1||a===!1&&b.type===or&&t.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(A,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function j(A,b){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",S));const rt=b.source;let st=u.get(rt);st===void 0&&(st={},u.set(rt,st));const nt=I(b);if(nt!==A.__cacheKey){st[nt]===void 0&&(st[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),st[nt].usedTimes++;const bt=st[A.__cacheKey];bt!==void 0&&(st[A.__cacheKey].usedTimes--,bt.usedTimes===0&&y(b)),A.__cacheKey=nt,A.__webglTexture=st[nt].texture}return G}function it(A,b,G){let rt=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(rt=n.TEXTURE_3D);const st=j(A,b),nt=b.source;e.bindTexture(rt,A.__webglTexture,n.TEXTURE0+G);const bt=i.get(nt);if(nt.version!==bt.__version||st===!0){e.activeTexture(n.TEXTURE0+G);const vt=ee.getPrimaries(ee.workingColorSpace),St=b.colorSpace===vn?null:ee.getPrimaries(b.colorSpace),Dt=b.colorSpace===vn||vt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const tt=d(b)&&p(b.image)===!1;let q=_(b.image,tt,!1,s.maxTextureSize);q=dt(b,q);const Rt=p(q)||a,It=r.convert(b.format,b.colorSpace);let Tt=r.convert(b.type),mt=E(b.internalFormat,It,Tt,b.colorSpace,b.isVideoTexture);X(rt,b,Rt);let _t;const Lt=b.mipmaps,Nt=a&&b.isVideoTexture!==!0&&mt!==Wl,Zt=bt.__version===void 0||st===!0,Bt=P(b,q,Rt);if(b.isDepthTexture)mt=n.DEPTH_COMPONENT,a?b.type===si?mt=n.DEPTH_COMPONENT32F:b.type===ii?mt=n.DEPTH_COMPONENT24:b.type===Fi?mt=n.DEPTH24_STENCIL8:mt=n.DEPTH_COMPONENT16:b.type===si&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Oi&&mt===n.DEPTH_COMPONENT&&b.type!==ya&&b.type!==ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=ii,Tt=r.convert(b.type)),b.format===Is&&mt===n.DEPTH_COMPONENT&&(mt=n.DEPTH_STENCIL,b.type!==Fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Fi,Tt=r.convert(b.type))),Zt&&(Nt?e.texStorage2D(n.TEXTURE_2D,1,mt,q.width,q.height):e.texImage2D(n.TEXTURE_2D,0,mt,q.width,q.height,0,It,Tt,null));else if(b.isDataTexture)if(Lt.length>0&&Rt){Nt&&Zt&&e.texStorage2D(n.TEXTURE_2D,Bt,mt,Lt[0].width,Lt[0].height);for(let at=0,F=Lt.length;at<F;at++)_t=Lt[at],Nt?e.texSubImage2D(n.TEXTURE_2D,at,0,0,_t.width,_t.height,It,Tt,_t.data):e.texImage2D(n.TEXTURE_2D,at,mt,_t.width,_t.height,0,It,Tt,_t.data);b.generateMipmaps=!1}else Nt?(Zt&&e.texStorage2D(n.TEXTURE_2D,Bt,mt,q.width,q.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,q.width,q.height,It,Tt,q.data)):e.texImage2D(n.TEXTURE_2D,0,mt,q.width,q.height,0,It,Tt,q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Nt&&Zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,mt,Lt[0].width,Lt[0].height,q.depth);for(let at=0,F=Lt.length;at<F;at++)_t=Lt[at],b.format!==An?It!==null?Nt?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,_t.width,_t.height,q.depth,It,_t.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,mt,_t.width,_t.height,q.depth,0,_t.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,_t.width,_t.height,q.depth,It,Tt,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,mt,_t.width,_t.height,q.depth,0,It,Tt,_t.data)}else{Nt&&Zt&&e.texStorage2D(n.TEXTURE_2D,Bt,mt,Lt[0].width,Lt[0].height);for(let at=0,F=Lt.length;at<F;at++)_t=Lt[at],b.format!==An?It!==null?Nt?e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,_t.width,_t.height,It,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,at,mt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?e.texSubImage2D(n.TEXTURE_2D,at,0,0,_t.width,_t.height,It,Tt,_t.data):e.texImage2D(n.TEXTURE_2D,at,mt,_t.width,_t.height,0,It,Tt,_t.data)}else if(b.isDataArrayTexture)Nt?(Zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,mt,q.width,q.height,q.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,It,Tt,q.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,mt,q.width,q.height,q.depth,0,It,Tt,q.data);else if(b.isData3DTexture)Nt?(Zt&&e.texStorage3D(n.TEXTURE_3D,Bt,mt,q.width,q.height,q.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,It,Tt,q.data)):e.texImage3D(n.TEXTURE_3D,0,mt,q.width,q.height,q.depth,0,It,Tt,q.data);else if(b.isFramebufferTexture){if(Zt)if(Nt)e.texStorage2D(n.TEXTURE_2D,Bt,mt,q.width,q.height);else{let at=q.width,F=q.height;for(let ft=0;ft<Bt;ft++)e.texImage2D(n.TEXTURE_2D,ft,mt,at,F,0,It,Tt,null),at>>=1,F>>=1}}else if(Lt.length>0&&Rt){Nt&&Zt&&e.texStorage2D(n.TEXTURE_2D,Bt,mt,Lt[0].width,Lt[0].height);for(let at=0,F=Lt.length;at<F;at++)_t=Lt[at],Nt?e.texSubImage2D(n.TEXTURE_2D,at,0,0,It,Tt,_t):e.texImage2D(n.TEXTURE_2D,at,mt,It,Tt,_t);b.generateMipmaps=!1}else Nt?(Zt&&e.texStorage2D(n.TEXTURE_2D,Bt,mt,q.width,q.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,Tt,q)):e.texImage2D(n.TEXTURE_2D,0,mt,It,Tt,q);x(b,Rt)&&M(rt),bt.__version=nt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function gt(A,b,G){if(b.image.length!==6)return;const rt=j(A,b),st=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+G);const nt=i.get(st);if(st.version!==nt.__version||rt===!0){e.activeTexture(n.TEXTURE0+G);const bt=ee.getPrimaries(ee.workingColorSpace),vt=b.colorSpace===vn?null:ee.getPrimaries(b.colorSpace),St=b.colorSpace===vn||bt===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Dt=b.isCompressedTexture||b.image[0].isCompressedTexture,tt=b.image[0]&&b.image[0].isDataTexture,q=[];for(let at=0;at<6;at++)!Dt&&!tt?q[at]=_(b.image[at],!1,!0,s.maxCubemapSize):q[at]=tt?b.image[at].image:b.image[at],q[at]=dt(b,q[at]);const Rt=q[0],It=p(Rt)||a,Tt=r.convert(b.format,b.colorSpace),mt=r.convert(b.type),_t=E(b.internalFormat,Tt,mt,b.colorSpace),Lt=a&&b.isVideoTexture!==!0,Nt=nt.__version===void 0||rt===!0;let Zt=P(b,Rt,It);X(n.TEXTURE_CUBE_MAP,b,It);let Bt;if(Dt){Lt&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,_t,Rt.width,Rt.height);for(let at=0;at<6;at++){Bt=q[at].mipmaps;for(let F=0;F<Bt.length;F++){const ft=Bt[F];b.format!==An?Tt!==null?Lt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,F,0,0,ft.width,ft.height,Tt,ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,F,_t,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,F,0,0,ft.width,ft.height,Tt,mt,ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,F,_t,ft.width,ft.height,0,Tt,mt,ft.data)}}}else{Bt=b.mipmaps,Lt&&Nt&&(Bt.length>0&&Zt++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,_t,q[0].width,q[0].height));for(let at=0;at<6;at++)if(tt){Lt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,q[at].width,q[at].height,Tt,mt,q[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,_t,q[at].width,q[at].height,0,Tt,mt,q[at].data);for(let F=0;F<Bt.length;F++){const ut=Bt[F].image[at].image;Lt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,F+1,0,0,ut.width,ut.height,Tt,mt,ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,F+1,_t,ut.width,ut.height,0,Tt,mt,ut.data)}}else{Lt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Tt,mt,q[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,_t,Tt,mt,q[at]);for(let F=0;F<Bt.length;F++){const ft=Bt[F];Lt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,F+1,0,0,Tt,mt,ft.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,F+1,_t,Tt,mt,ft.image[at])}}}x(b,It)&&M(n.TEXTURE_CUBE_MAP),nt.__version=st.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function lt(A,b,G,rt,st,nt){const bt=r.convert(G.format,G.colorSpace),vt=r.convert(G.type),St=E(G.internalFormat,bt,vt,G.colorSpace);if(!i.get(b).__hasExternalTextures){const tt=Math.max(1,b.width>>nt),q=Math.max(1,b.height>>nt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,nt,St,tt,q,b.depth,0,bt,vt,null):e.texImage2D(st,nt,St,tt,q,0,bt,vt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),$(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,st,i.get(G).__webglTexture,0,ot(b)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,st,i.get(G).__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(A,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer&&!b.stencilBuffer){let rt=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(G||$(b)){const st=b.depthTexture;st&&st.isDepthTexture&&(st.type===si?rt=n.DEPTH_COMPONENT32F:st.type===ii&&(rt=n.DEPTH_COMPONENT24));const nt=ot(b);$(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,rt,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,rt,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,rt,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(b.depthBuffer&&b.stencilBuffer){const rt=ot(b);G&&$(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,n.DEPTH24_STENCIL8,b.width,b.height):$(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{const rt=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let st=0;st<rt.length;st++){const nt=rt[st],bt=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),St=E(nt.internalFormat,bt,vt,nt.colorSpace),Dt=ot(b);G&&$(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,St,b.width,b.height):$(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,St,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,St,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),N(b.depthTexture,0);const rt=i.get(b.depthTexture).__webglTexture,st=ot(b);if(b.depthTexture.format===Oi)$(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(b.depthTexture.format===Is)$(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function yt(A){const b=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Et(b.__webglFramebuffer,A)}else if(G){b.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[rt]),b.__webglDepthbuffer[rt]=n.createRenderbuffer(),xt(b.__webglDepthbuffer[rt],A,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),xt(b.__webglDepthbuffer,A,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(A,b,G){const rt=i.get(A);b!==void 0&&lt(rt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&yt(A)}function D(A){const b=A.texture,G=i.get(A),rt=i.get(b);A.addEventListener("dispose",w),A.isWebGLMultipleRenderTargets!==!0&&(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=b.version,o.memory.textures++);const st=A.isWebGLCubeRenderTarget===!0,nt=A.isWebGLMultipleRenderTargets===!0,bt=p(A)||a;if(st){G.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(a&&b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[vt]=[];for(let St=0;St<b.mipmaps.length;St++)G.__webglFramebuffer[vt][St]=n.createFramebuffer()}else G.__webglFramebuffer[vt]=n.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let vt=0;vt<b.mipmaps.length;vt++)G.__webglFramebuffer[vt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(nt)if(s.drawBuffers){const vt=A.texture;for(let St=0,Dt=vt.length;St<Dt;St++){const tt=i.get(vt[St]);tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&$(A)===!1){const vt=nt?b:[b];G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let St=0;St<vt.length;St++){const Dt=vt[St];G.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[St]);const tt=r.convert(Dt.format,Dt.colorSpace),q=r.convert(Dt.type),Rt=E(Dt.internalFormat,tt,q,Dt.colorSpace,A.isXRRenderTarget===!0),It=ot(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,Rt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,G.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),X(n.TEXTURE_CUBE_MAP,b,bt);for(let vt=0;vt<6;vt++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)lt(G.__webglFramebuffer[vt][St],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,St);else lt(G.__webglFramebuffer[vt],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);x(b,bt)&&M(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){const vt=A.texture;for(let St=0,Dt=vt.length;St<Dt;St++){const tt=vt[St],q=i.get(tt);e.bindTexture(n.TEXTURE_2D,q.__webglTexture),X(n.TEXTURE_2D,tt,bt),lt(G.__webglFramebuffer,A,tt,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,0),x(tt,bt)&&M(n.TEXTURE_2D)}e.unbindTexture()}else{let vt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?vt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(vt,rt.__webglTexture),X(vt,b,bt),a&&b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)lt(G.__webglFramebuffer[St],A,b,n.COLOR_ATTACHMENT0,vt,St);else lt(G.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,vt,0);x(b,bt)&&M(vt),e.unbindTexture()}A.depthBuffer&&yt(A)}function ht(A){const b=p(A)||a,G=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let rt=0,st=G.length;rt<st;rt++){const nt=G[rt];if(x(nt,b)){const bt=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,vt=i.get(nt).__webglTexture;e.bindTexture(bt,vt),M(bt),e.unbindTexture()}}}function Q(A){if(a&&A.samples>0&&$(A)===!1){const b=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],G=A.width,rt=A.height;let st=n.COLOR_BUFFER_BIT;const nt=[],bt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=i.get(A),St=A.isWebGLMultipleRenderTargets===!0;if(St)for(let Dt=0;Dt<b.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Dt=0;Dt<b.length;Dt++){nt.push(n.COLOR_ATTACHMENT0+Dt),A.depthBuffer&&nt.push(bt);const tt=vt.__ignoreDepthValues!==void 0?vt.__ignoreDepthValues:!1;if(tt===!1&&(A.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),St&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,vt.__webglColorRenderbuffer[Dt]),tt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[bt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[bt])),St){const q=i.get(b[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,q,0)}n.blitFramebuffer(0,0,G,rt,0,0,G,rt,st,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let Dt=0;Dt<b.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,vt.__webglColorRenderbuffer[Dt]);const tt=i.get(b[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}}function ot(A){return Math.min(s.maxSamples,A.samples)}function $(A){const b=i.get(A);return a&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function At(A){const b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function dt(A,b){const G=A.colorSpace,rt=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===fa||G!==Yn&&G!==vn&&(ee.getTransfer(G)===se?a===!1?t.has("EXT_sRGB")===!0&&rt===An?(A.format=fa,A.minFilter=mn,A.generateMipmaps=!1):b=Jl.sRGBToLinear(b):(rt!==An||st!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}this.allocateTextureUnit=U,this.resetTextureUnits=B,this.setTexture2D=N,this.setTexture2DArray=W,this.setTexture3D=k,this.setTextureCube=V,this.rebindTextures=wt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=$}function eg(n,t,e){const i=e.isWebGL2;function s(r,o=vn){let a;const c=ee.getTransfer(o);if(r===hi)return n.UNSIGNED_BYTE;if(r===zl)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Gl)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Su)return n.BYTE;if(r===Eu)return n.SHORT;if(r===ya)return n.UNSIGNED_SHORT;if(r===Bl)return n.INT;if(r===ii)return n.UNSIGNED_INT;if(r===si)return n.FLOAT;if(r===or)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===bu)return n.ALPHA;if(r===An)return n.RGBA;if(r===Tu)return n.LUMINANCE;if(r===wu)return n.LUMINANCE_ALPHA;if(r===Oi)return n.DEPTH_COMPONENT;if(r===Is)return n.DEPTH_STENCIL;if(r===fa)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Au)return n.RED;if(r===Hl)return n.RED_INTEGER;if(r===Ru)return n.RG;if(r===kl)return n.RG_INTEGER;if(r===Vl)return n.RGBA_INTEGER;if(r===Ao||r===Ro||r===Co||r===Po)if(c===se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ao)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ro)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Co)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Po)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ao)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ro)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Co)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Po)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ec||r===nc||r===ic||r===sc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ec)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===nc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ic)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===sc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Wl)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===rc||r===oc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===rc)return c===se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===oc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ac||r===cc||r===lc||r===hc||r===uc||r===fc||r===dc||r===pc||r===mc||r===gc||r===_c||r===vc||r===xc||r===Mc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===ac)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===cc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===lc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===hc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===uc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===fc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===dc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===pc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===mc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===gc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_c)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===vc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===xc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Mc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Lo||r===yc||r===Sc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Lo)return c===se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===yc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Sc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Cu||r===Ec||r===bc||r===Tc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Lo)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ec)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===bc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Tc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Fi?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}class ng extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Dn extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ig={type:"move"};class ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),d=this._getHandJoint(l,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&u>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ig)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Dn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class sg extends Bs{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,g=null;const _=e.getContextAttributes();let p=null,d=null;const x=[],M=[],E=new ct;let P=null;const T=new gn;T.layers.enable(1),T.viewport=new Ae;const S=new gn;S.layers.enable(2),S.viewport=new Ae;const w=[T,S],v=new ng;v.layers.enable(1),v.layers.enable(2);let y=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=x[X];return j===void 0&&(j=new ta,x[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=x[X];return j===void 0&&(j=new ta,x[X]=j),j.getGripSpace()},this.getHand=function(X){let j=x[X];return j===void 0&&(j=new ta,x[X]=j),j.getHandSpace()};function L(X){const j=M.indexOf(X.inputSource);if(j===-1)return;const it=x[j];it!==void 0&&(it.update(X.inputSource,X.frame,l||o),it.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",U);for(let X=0;X<x.length;X++){const j=M[X];j!==null&&(M[X]=null,x[X].disconnect(j))}y=null,R=null,t.setRenderTarget(p),m=null,u=null,f=null,s=null,d=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",B),s.addEventListener("inputsourceschange",U),_.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const j={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),d=new ki(m.framebufferWidth,m.framebufferHeight,{format:An,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let j=null,it=null,gt=null;_.depth&&(gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=_.stencil?Is:Oi,it=_.stencil?Fi:ii);const lt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),d=new ki(u.textureWidth,u.textureHeight,{format:An,type:hi,depthTexture:new ch(u.textureWidth,u.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});const xt=t.properties.get(d);xt.__ignoreDepthValues=u.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(X){for(let j=0;j<X.removed.length;j++){const it=X.removed[j],gt=M.indexOf(it);gt>=0&&(M[gt]=null,x[gt].disconnect(it))}for(let j=0;j<X.added.length;j++){const it=X.added[j];let gt=M.indexOf(it);if(gt===-1){for(let xt=0;xt<x.length;xt++)if(xt>=M.length){M.push(it),gt=xt;break}else if(M[xt]===null){M[xt]=it,gt=xt;break}if(gt===-1)break}const lt=x[gt];lt&&lt.connect(it)}}const I=new O,N=new O;function W(X,j,it){I.setFromMatrixPosition(j.matrixWorld),N.setFromMatrixPosition(it.matrixWorld);const gt=I.distanceTo(N),lt=j.projectionMatrix.elements,xt=it.projectionMatrix.elements,Et=lt[14]/(lt[10]-1),yt=lt[14]/(lt[10]+1),wt=(lt[9]+1)/lt[5],D=(lt[9]-1)/lt[5],ht=(lt[8]-1)/lt[0],Q=(xt[8]+1)/xt[0],ot=Et*ht,$=Et*Q,At=gt/(-ht+Q),dt=At*-ht;j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(dt),X.translateZ(At),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();const A=Et+At,b=yt+At,G=ot-dt,rt=$+(gt-dt),st=wt*yt/b*A,nt=D*yt/b*A;X.projectionMatrix.makePerspective(G,rt,st,nt,A,b),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function k(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;v.near=S.near=T.near=X.near,v.far=S.far=T.far=X.far,(y!==v.near||R!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),y=v.near,R=v.far);const j=X.parent,it=v.cameras;k(v,j);for(let gt=0;gt<it.length;gt++)k(it[gt],j);it.length===2?W(v,T,S):v.projectionMatrix.copy(T.projectionMatrix),V(X,v,j)};function V(X,j,it){it===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(it.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ar*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)};let J=null;function z(X,j){if(h=j.getViewerPose(l||o),g=j,h!==null){const it=h.views;m!==null&&(t.setRenderTargetFramebuffer(d,m.framebuffer),t.setRenderTarget(d));let gt=!1;it.length!==v.cameras.length&&(v.cameras.length=0,gt=!0);for(let lt=0;lt<it.length;lt++){const xt=it[lt];let Et=null;if(m!==null)Et=m.getViewport(xt);else{const wt=f.getViewSubImage(u,xt);Et=wt.viewport,lt===0&&(t.setRenderTargetTextures(d,wt.colorTexture,u.ignoreDepthValues?void 0:wt.depthStencilTexture),t.setRenderTarget(d))}let yt=w[lt];yt===void 0&&(yt=new gn,yt.layers.enable(lt),yt.viewport=new Ae,w[lt]=yt),yt.matrix.fromArray(xt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(xt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Et.x,Et.y,Et.width,Et.height),lt===0&&(v.matrix.copy(yt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),gt===!0&&v.cameras.push(yt)}}for(let it=0;it<x.length;it++){const gt=M[it],lt=x[it];gt!==null&&lt!==void 0&&lt.update(gt,j,l||o)}J&&J(X,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}const et=new oh;et.setAnimationLoop(z),this.setAnimationLoop=function(X){J=X},this.dispose=function(){}}}function rg(n,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,ih(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,x,M,E){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,E)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,x,M):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===We&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===We&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const x=t.get(d).envMap;if(x&&(p.envMap.value=x,p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap){p.lightMap.value=d.lightMap;const M=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=d.lightMapIntensity*M,e(d.lightMap,p.lightMapTransform)}d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,x,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*x,p.scale.value=M*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),t.get(d).envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,x){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===We&&p.clearcoatNormalScale.value.negate())),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){const x=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function og(n,t,e,i){let s={},r={},o=[];const a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(x,M){const E=M.program;i.uniformBlockBinding(x,E)}function l(x,M){let E=s[x.id];E===void 0&&(g(x),E=h(x),s[x.id]=E,x.addEventListener("dispose",p));const P=M.program;i.updateUBOMapping(x,P);const T=t.render.frame;r[x.id]!==T&&(u(x),r[x.id]=T)}function h(x){const M=f();x.__bindingPointIndex=M;const E=n.createBuffer(),P=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,P,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,E),E}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const M=s[x.id],E=x.uniforms,P=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,S=E.length;T<S;T++){const w=Array.isArray(E[T])?E[T]:[E[T]];for(let v=0,y=w.length;v<y;v++){const R=w[v];if(m(R,T,v,P)===!0){const L=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let U=0;for(let I=0;I<B.length;I++){const N=B[I],W=_(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,L+U,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,U),U+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,M,E,P){const T=x.value,S=M+"_"+E;if(P[S]===void 0)return typeof T=="number"||typeof T=="boolean"?P[S]=T:P[S]=T.clone(),!0;{const w=P[S];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return P[S]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function g(x){const M=x.uniforms;let E=0;const P=16;for(let S=0,w=M.length;S<w;S++){const v=Array.isArray(M[S])?M[S]:[M[S]];for(let y=0,R=v.length;y<R;y++){const L=v[y],B=Array.isArray(L.value)?L.value:[L.value];for(let U=0,I=B.length;U<I;U++){const N=B[U],W=_(N),k=E%P;k!==0&&P-k<W.boundary&&(E+=P-k),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=E,E+=W.storage}}}const T=E%P;return T>0&&(E+=P-T),x.__size=E,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function p(x){const M=x.target;M.removeEventListener("dispose",p);const E=o.indexOf(M.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(const x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}class ph{constructor(t={}){const{canvas:e=tf(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=o;const m=new Uint32Array(4),g=new Int32Array(4);let _=null,p=null;const d=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this._useLegacyLights=!1,this.toneMapping=li,this.toneMappingExposure=1;const M=this;let E=!1,P=0,T=0,S=null,w=-1,v=null;const y=new Ae,R=new Ae;let L=null;const B=new zt(0);let U=0,I=e.width,N=e.height,W=1,k=null,V=null;const J=new Ae(0,0,I,N),z=new Ae(0,0,I,N);let et=!1;const X=new ba;let j=!1,it=!1,gt=null;const lt=new re,xt=new ct,Et=new O,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function wt(){return S===null?W:1}let D=i;function ht(C,H){for(let Z=0;Z<C.length;Z++){const K=C[Z],Y=e.getContext(K,H);if(Y!==null)return Y}return null}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ma}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",F,!1),e.addEventListener("webglcontextcreationerror",ft,!1),D===null){const H=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&H.shift(),D=ht(H,C),D===null)throw ht(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Q,ot,$,At,dt,A,b,G,rt,st,nt,bt,vt,St,Dt,tt,q,Rt,It,Tt,mt,_t,Lt,Nt;function Zt(){Q=new g0(D),ot=new h0(D,Q,t),Q.init(ot),_t=new eg(D,Q,ot),$=new Qm(D,Q,ot),At=new x0(D),dt=new zm,A=new tg(D,Q,$,dt,ot,_t,At),b=new f0(M),G=new m0(M),rt=new Af(D,ot),Lt=new c0(D,Q,rt,ot),st=new _0(D,rt,At,Lt),nt=new E0(D,st,rt,At),It=new S0(D,ot,A),tt=new u0(dt),bt=new Bm(M,b,G,Q,ot,Lt,tt),vt=new rg(M,dt),St=new Hm,Dt=new Ym(Q,ot),Rt=new a0(M,b,G,$,nt,u,c),q=new $m(M,nt,ot),Nt=new og(D,At,ot,$),Tt=new l0(D,Q,At,ot),mt=new v0(D,Q,At,ot),At.programs=bt.programs,M.capabilities=ot,M.extensions=Q,M.properties=dt,M.renderLists=St,M.shadowMap=q,M.state=$,M.info=At}Zt();const Bt=new sg(M,D);this.xr=Bt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=Q.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Q.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(I,N,!1))},this.getSize=function(C){return C.set(I,N)},this.setSize=function(C,H,Z=!0){if(Bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=C,N=H,e.width=Math.floor(C*W),e.height=Math.floor(H*W),Z===!0&&(e.style.width=C+"px",e.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(I*W,N*W).floor()},this.setDrawingBufferSize=function(C,H,Z){I=C,N=H,W=Z,e.width=Math.floor(C*Z),e.height=Math.floor(H*Z),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(y)},this.getViewport=function(C){return C.copy(J)},this.setViewport=function(C,H,Z,K){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,H,Z,K),$.viewport(y.copy(J).multiplyScalar(W).floor())},this.getScissor=function(C){return C.copy(z)},this.setScissor=function(C,H,Z,K){C.isVector4?z.set(C.x,C.y,C.z,C.w):z.set(C,H,Z,K),$.scissor(R.copy(z).multiplyScalar(W).floor())},this.getScissorTest=function(){return et},this.setScissorTest=function(C){$.setScissorTest(et=C)},this.setOpaqueSort=function(C){k=C},this.setTransparentSort=function(C){V=C},this.getClearColor=function(C){return C.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(C=!0,H=!0,Z=!0){let K=0;if(C){let Y=!1;if(S!==null){const Mt=S.texture.format;Y=Mt===Vl||Mt===kl||Mt===Hl}if(Y){const Mt=S.texture.type,Ut=Mt===hi||Mt===ii||Mt===ya||Mt===Fi||Mt===zl||Mt===Gl,Ft=Rt.getClearColor(),Ot=Rt.getClearAlpha(),Wt=Ft.r,Gt=Ft.g,Ht=Ft.b;Ut?(m[0]=Wt,m[1]=Gt,m[2]=Ht,m[3]=Ot,D.clearBufferuiv(D.COLOR,0,m)):(g[0]=Wt,g[1]=Gt,g[2]=Ht,g[3]=Ot,D.clearBufferiv(D.COLOR,0,g))}else K|=D.COLOR_BUFFER_BIT}H&&(K|=D.DEPTH_BUFFER_BIT),Z&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",F,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),St.dispose(),Dt.dispose(),dt.dispose(),b.dispose(),G.dispose(),nt.dispose(),Lt.dispose(),Nt.dispose(),bt.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",Ee),Bt.removeEventListener("sessionend",te),gt&&(gt.dispose(),gt=null),Oe.stop()};function at(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const C=At.autoReset,H=q.enabled,Z=q.autoUpdate,K=q.needsUpdate,Y=q.type;Zt(),At.autoReset=C,q.enabled=H,q.autoUpdate=Z,q.needsUpdate=K,q.type=Y}function ft(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ut(C){const H=C.target;H.removeEventListener("dispose",ut),Pt(H)}function Pt(C){Ct(C),dt.remove(C)}function Ct(C){const H=dt.get(C).programs;H!==void 0&&(H.forEach(function(Z){bt.releaseProgram(Z)}),C.isShaderMaterial&&bt.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,Z,K,Y,Mt){H===null&&(H=yt);const Ut=Y.isMesh&&Y.matrixWorld.determinant()<0,Ft=Bh(C,H,Z,K,Y);$.setMaterial(K,Ut);let Ot=Z.index,Wt=1;if(K.wireframe===!0){if(Ot=st.getWireframeAttribute(Z),Ot===void 0)return;Wt=2}const Gt=Z.drawRange,Ht=Z.attributes.position;let de=Gt.start*Wt,Qe=(Gt.start+Gt.count)*Wt;Mt!==null&&(de=Math.max(de,Mt.start*Wt),Qe=Math.min(Qe,(Mt.start+Mt.count)*Wt)),Ot!==null?(de=Math.max(de,0),Qe=Math.min(Qe,Ot.count)):Ht!=null&&(de=Math.max(de,0),Qe=Math.min(Qe,Ht.count));const be=Qe-de;if(be<0||be===1/0)return;Lt.setup(Y,K,Ft,Z,Ot);let On,le=Tt;if(Ot!==null&&(On=rt.get(Ot),le=mt,le.setIndex(On)),Y.isMesh)K.wireframe===!0?($.setLineWidth(K.wireframeLinewidth*wt()),le.setMode(D.LINES)):le.setMode(D.TRIANGLES);else if(Y.isLine){let qt=K.linewidth;qt===void 0&&(qt=1),$.setLineWidth(qt*wt()),Y.isLineSegments?le.setMode(D.LINES):Y.isLineLoop?le.setMode(D.LINE_LOOP):le.setMode(D.LINE_STRIP)}else Y.isPoints?le.setMode(D.POINTS):Y.isSprite&&le.setMode(D.TRIANGLES);if(Y.isBatchedMesh)le.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)le.renderInstances(de,be,Y.count);else if(Z.isInstancedBufferGeometry){const qt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,So=Math.min(Z.instanceCount,qt);le.renderInstances(de,be,So)}else le.render(de,be)};function jt(C,H,Z){C.transparent===!0&&C.side===Ze&&C.forceSinglePass===!1?(C.side=We,C.needsUpdate=!0,vr(C,H,Z),C.side=pi,C.needsUpdate=!0,vr(C,H,Z),C.side=Ze):vr(C,H,Z)}this.compile=function(C,H,Z=null){Z===null&&(Z=C),p=Dt.get(Z),p.init(),x.push(p),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),C!==Z&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights(M._useLegacyLights);const K=new Set;return C.traverse(function(Y){const Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let Ut=0;Ut<Mt.length;Ut++){const Ft=Mt[Ut];jt(Ft,Z,Y),K.add(Ft)}else jt(Mt,Z,Y),K.add(Mt)}),x.pop(),p=null,K},this.compileAsync=function(C,H,Z=null){const K=this.compile(C,H,Z);return new Promise(Y=>{function Mt(){if(K.forEach(function(Ut){dt.get(Ut).currentProgram.isReady()&&K.delete(Ut)}),K.size===0){Y(C);return}setTimeout(Mt,10)}Q.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Jt=null;function ce(C){Jt&&Jt(C)}function Ee(){Oe.stop()}function te(){Oe.start()}const Oe=new oh;Oe.setAnimationLoop(ce),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(C){Jt=C,Bt.setAnimationLoop(C),C===null?Oe.stop():Oe.start()},Bt.addEventListener("sessionstart",Ee),Bt.addEventListener("sessionend",te),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(H),H=Bt.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,H,S),p=Dt.get(C,x.length),p.init(),x.push(p),lt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),X.setFromProjectionMatrix(lt),it=this.localClippingEnabled,j=tt.init(this.clippingPlanes,it),_=St.get(C,d.length),_.init(),d.push(_),Pn(C,H,0,M.sortObjects),_.finish(),M.sortObjects===!0&&_.sort(k,V),this.info.render.frame++,j===!0&&tt.beginShadows();const Z=p.state.shadowsArray;if(q.render(Z,C,H),j===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Rt.render(_,C),p.setupLights(M._useLegacyLights),H.isArrayCamera){const K=H.cameras;for(let Y=0,Mt=K.length;Y<Mt;Y++){const Ut=K[Y];ka(_,C,Ut,Ut.viewport)}}else ka(_,C,H);S!==null&&(A.updateMultisampleRenderTarget(S),A.updateRenderTargetMipmap(S)),C.isScene===!0&&C.onAfterRender(M,C,H),Lt.resetDefaultState(),w=-1,v=null,x.pop(),x.length>0?p=x[x.length-1]:p=null,d.pop(),d.length>0?_=d[d.length-1]:_=null};function Pn(C,H,Z,K){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){K&&Et.setFromMatrixPosition(C.matrixWorld).applyMatrix4(lt);const Ut=nt.update(C),Ft=C.material;Ft.visible&&_.push(C,Ut,Ft,Z,Et.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){const Ut=nt.update(C),Ft=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Et.copy(C.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Et.copy(Ut.boundingSphere.center)),Et.applyMatrix4(C.matrixWorld).applyMatrix4(lt)),Array.isArray(Ft)){const Ot=Ut.groups;for(let Wt=0,Gt=Ot.length;Wt<Gt;Wt++){const Ht=Ot[Wt],de=Ft[Ht.materialIndex];de&&de.visible&&_.push(C,Ut,de,Z,Et.z,Ht)}}else Ft.visible&&_.push(C,Ut,Ft,Z,Et.z,null)}}const Mt=C.children;for(let Ut=0,Ft=Mt.length;Ut<Ft;Ut++)Pn(Mt[Ut],H,Z,K)}function ka(C,H,Z,K){const Y=C.opaque,Mt=C.transmissive,Ut=C.transparent;p.setupLightsView(Z),j===!0&&tt.setGlobalState(M.clippingPlanes,Z),Mt.length>0&&Oh(Y,Mt,H,Z),K&&$.viewport(y.copy(K)),Y.length>0&&_r(Y,H,Z),Mt.length>0&&_r(Mt,H,Z),Ut.length>0&&_r(Ut,H,Z),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Oh(C,H,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;const Mt=ot.isWebGL2;gt===null&&(gt=new ki(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?or:hi,minFilter:rr,samples:Mt?4:0})),M.getDrawingBufferSize(xt),Mt?gt.setSize(xt.x,xt.y):gt.setSize(eo(xt.x),eo(xt.y));const Ut=M.getRenderTarget();M.setRenderTarget(gt),M.getClearColor(B),U=M.getClearAlpha(),U<1&&M.setClearColor(16777215,.5),M.clear();const Ft=M.toneMapping;M.toneMapping=li,_r(C,Z,K),A.updateMultisampleRenderTarget(gt),A.updateRenderTargetMipmap(gt);let Ot=!1;for(let Wt=0,Gt=H.length;Wt<Gt;Wt++){const Ht=H[Wt],de=Ht.object,Qe=Ht.geometry,be=Ht.material,On=Ht.group;if(be.side===Ze&&de.layers.test(K.layers)){const le=be.side;be.side=We,be.needsUpdate=!0,Va(de,Z,K,Qe,be,On),be.side=le,be.needsUpdate=!0,Ot=!0}}Ot===!0&&(A.updateMultisampleRenderTarget(gt),A.updateRenderTargetMipmap(gt)),M.setRenderTarget(Ut),M.setClearColor(B,U),M.toneMapping=Ft}function _r(C,H,Z){const K=H.isScene===!0?H.overrideMaterial:null;for(let Y=0,Mt=C.length;Y<Mt;Y++){const Ut=C[Y],Ft=Ut.object,Ot=Ut.geometry,Wt=K===null?Ut.material:K,Gt=Ut.group;Ft.layers.test(Z.layers)&&Va(Ft,H,Z,Ot,Wt,Gt)}}function Va(C,H,Z,K,Y,Mt){C.onBeforeRender(M,H,Z,K,Y,Mt),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(M,H,Z,K,C,Mt),Y.transparent===!0&&Y.side===Ze&&Y.forceSinglePass===!1?(Y.side=We,Y.needsUpdate=!0,M.renderBufferDirect(Z,H,K,Y,C,Mt),Y.side=pi,Y.needsUpdate=!0,M.renderBufferDirect(Z,H,K,Y,C,Mt),Y.side=Ze):M.renderBufferDirect(Z,H,K,Y,C,Mt),C.onAfterRender(M,H,Z,K,Y,Mt)}function vr(C,H,Z){H.isScene!==!0&&(H=yt);const K=dt.get(C),Y=p.state.lights,Mt=p.state.shadowsArray,Ut=Y.state.version,Ft=bt.getParameters(C,Y.state,Mt,H,Z),Ot=bt.getProgramCacheKey(Ft);let Wt=K.programs;K.environment=C.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(C.isMeshStandardMaterial?G:b).get(C.envMap||K.environment),Wt===void 0&&(C.addEventListener("dispose",ut),Wt=new Map,K.programs=Wt);let Gt=Wt.get(Ot);if(Gt!==void 0){if(K.currentProgram===Gt&&K.lightsStateVersion===Ut)return Xa(C,Ft),Gt}else Ft.uniforms=bt.getUniforms(C),C.onBuild(Z,Ft,M),C.onBeforeCompile(Ft,M),Gt=bt.acquireProgram(Ft,Ot),Wt.set(Ot,Gt),K.uniforms=Ft.uniforms;const Ht=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ht.clippingPlanes=tt.uniform),Xa(C,Ft),K.needsLights=Gh(C),K.lightsStateVersion=Ut,K.needsLights&&(Ht.ambientLightColor.value=Y.state.ambient,Ht.lightProbe.value=Y.state.probe,Ht.directionalLights.value=Y.state.directional,Ht.directionalLightShadows.value=Y.state.directionalShadow,Ht.spotLights.value=Y.state.spot,Ht.spotLightShadows.value=Y.state.spotShadow,Ht.rectAreaLights.value=Y.state.rectArea,Ht.ltc_1.value=Y.state.rectAreaLTC1,Ht.ltc_2.value=Y.state.rectAreaLTC2,Ht.pointLights.value=Y.state.point,Ht.pointLightShadows.value=Y.state.pointShadow,Ht.hemisphereLights.value=Y.state.hemi,Ht.directionalShadowMap.value=Y.state.directionalShadowMap,Ht.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ht.spotShadowMap.value=Y.state.spotShadowMap,Ht.spotLightMatrix.value=Y.state.spotLightMatrix,Ht.spotLightMap.value=Y.state.spotLightMap,Ht.pointShadowMap.value=Y.state.pointShadowMap,Ht.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.currentProgram=Gt,K.uniformsList=null,Gt}function Wa(C){if(C.uniformsList===null){const H=C.currentProgram.getUniforms();C.uniformsList=Zr.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Xa(C,H){const Z=dt.get(C);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function Bh(C,H,Z,K,Y){H.isScene!==!0&&(H=yt),A.resetTextureUnits();const Mt=H.fog,Ut=K.isMeshStandardMaterial?H.environment:null,Ft=S===null?M.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Yn,Ot=(K.isMeshStandardMaterial?G:b).get(K.envMap||Ut),Wt=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Gt=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ht=!!Z.morphAttributes.position,de=!!Z.morphAttributes.normal,Qe=!!Z.morphAttributes.color;let be=li;K.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(be=M.toneMapping);const On=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,le=On!==void 0?On.length:0,qt=dt.get(K),So=p.state.lights;if(j===!0&&(it===!0||C!==v)){const cn=C===v&&K.id===w;tt.setState(K,C,cn)}let ue=!1;K.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==So.state.version||qt.outputColorSpace!==Ft||Y.isBatchedMesh&&qt.batching===!1||!Y.isBatchedMesh&&qt.batching===!0||Y.isInstancedMesh&&qt.instancing===!1||!Y.isInstancedMesh&&qt.instancing===!0||Y.isSkinnedMesh&&qt.skinning===!1||!Y.isSkinnedMesh&&qt.skinning===!0||Y.isInstancedMesh&&qt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&qt.instancingColor===!1&&Y.instanceColor!==null||qt.envMap!==Ot||K.fog===!0&&qt.fog!==Mt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==tt.numPlanes||qt.numIntersection!==tt.numIntersection)||qt.vertexAlphas!==Wt||qt.vertexTangents!==Gt||qt.morphTargets!==Ht||qt.morphNormals!==de||qt.morphColors!==Qe||qt.toneMapping!==be||ot.isWebGL2===!0&&qt.morphTargetsCount!==le)&&(ue=!0):(ue=!0,qt.__version=K.version);let yi=qt.currentProgram;ue===!0&&(yi=vr(K,H,Y));let qa=!1,Hs=!1,Eo=!1;const Le=yi.getUniforms(),Si=qt.uniforms;if($.useProgram(yi.program)&&(qa=!0,Hs=!0,Eo=!0),K.id!==w&&(w=K.id,Hs=!0),qa||v!==C){Le.setValue(D,"projectionMatrix",C.projectionMatrix),Le.setValue(D,"viewMatrix",C.matrixWorldInverse);const cn=Le.map.cameraPosition;cn!==void 0&&cn.setValue(D,Et.setFromMatrixPosition(C.matrixWorld)),ot.logarithmicDepthBuffer&&Le.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Le.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,Hs=!0,Eo=!0)}if(Y.isSkinnedMesh){Le.setOptional(D,Y,"bindMatrix"),Le.setOptional(D,Y,"bindMatrixInverse");const cn=Y.skeleton;cn&&(ot.floatVertexTextures?(cn.boneTexture===null&&cn.computeBoneTexture(),Le.setValue(D,"boneTexture",cn.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(Le.setOptional(D,Y,"batchingTexture"),Le.setValue(D,"batchingTexture",Y._matricesTexture,A));const bo=Z.morphAttributes;if((bo.position!==void 0||bo.normal!==void 0||bo.color!==void 0&&ot.isWebGL2===!0)&&It.update(Y,Z,yi),(Hs||qt.receiveShadow!==Y.receiveShadow)&&(qt.receiveShadow=Y.receiveShadow,Le.setValue(D,"receiveShadow",Y.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Si.envMap.value=Ot,Si.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),Hs&&(Le.setValue(D,"toneMappingExposure",M.toneMappingExposure),qt.needsLights&&zh(Si,Eo),Mt&&K.fog===!0&&vt.refreshFogUniforms(Si,Mt),vt.refreshMaterialUniforms(Si,K,W,N,gt),Zr.upload(D,Wa(qt),Si,A)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Zr.upload(D,Wa(qt),Si,A),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Le.setValue(D,"center",Y.center),Le.setValue(D,"modelViewMatrix",Y.modelViewMatrix),Le.setValue(D,"normalMatrix",Y.normalMatrix),Le.setValue(D,"modelMatrix",Y.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const cn=K.uniformsGroups;for(let To=0,Hh=cn.length;To<Hh;To++)if(ot.isWebGL2){const Ya=cn[To];Nt.update(Ya,yi),Nt.bind(Ya,yi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return yi}function zh(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function Gh(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(C,H,Z){dt.get(C.texture).__webglTexture=H,dt.get(C.depthTexture).__webglTexture=Z;const K=dt.get(C);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,H){const Z=dt.get(C);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,Z=0){S=C,P=H,T=Z;let K=!0,Y=null,Mt=!1,Ut=!1;if(C){const Ot=dt.get(C);Ot.__useDefaultFramebuffer!==void 0?($.bindFramebuffer(D.FRAMEBUFFER,null),K=!1):Ot.__webglFramebuffer===void 0?A.setupRenderTarget(C):Ot.__hasExternalTextures&&A.rebindTextures(C,dt.get(C.texture).__webglTexture,dt.get(C.depthTexture).__webglTexture);const Wt=C.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ut=!0);const Gt=dt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Gt[H])?Y=Gt[H][Z]:Y=Gt[H],Mt=!0):ot.isWebGL2&&C.samples>0&&A.useMultisampledRTT(C)===!1?Y=dt.get(C).__webglMultisampledFramebuffer:Array.isArray(Gt)?Y=Gt[Z]:Y=Gt,y.copy(C.viewport),R.copy(C.scissor),L=C.scissorTest}else y.copy(J).multiplyScalar(W).floor(),R.copy(z).multiplyScalar(W).floor(),L=et;if($.bindFramebuffer(D.FRAMEBUFFER,Y)&&ot.drawBuffers&&K&&$.drawBuffers(C,Y),$.viewport(y),$.scissor(R),$.setScissorTest(L),Mt){const Ot=dt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ot.__webglTexture,Z)}else if(Ut){const Ot=dt.get(C.texture),Wt=H||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ot.__webglTexture,Z||0,Wt)}w=-1},this.readRenderTargetPixels=function(C,H,Z,K,Y,Mt,Ut){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=dt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ft=Ft[Ut]),Ft){$.bindFramebuffer(D.FRAMEBUFFER,Ft);try{const Ot=C.texture,Wt=Ot.format,Gt=Ot.type;if(Wt!==An&&_t.convert(Wt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ht=Gt===or&&(Q.has("EXT_color_buffer_half_float")||ot.isWebGL2&&Q.has("EXT_color_buffer_float"));if(Gt!==hi&&_t.convert(Gt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Gt===si&&(ot.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!Ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-K&&Z>=0&&Z<=C.height-Y&&D.readPixels(H,Z,K,Y,_t.convert(Wt),_t.convert(Gt),Mt)}finally{const Ot=S!==null?dt.get(S).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,Ot)}}},this.copyFramebufferToTexture=function(C,H,Z=0){const K=Math.pow(2,-Z),Y=Math.floor(H.image.width*K),Mt=Math.floor(H.image.height*K);A.setTexture2D(H,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,C.x,C.y,Y,Mt),$.unbindTexture()},this.copyTextureToTexture=function(C,H,Z,K=0){const Y=H.image.width,Mt=H.image.height,Ut=_t.convert(Z.format),Ft=_t.convert(Z.type);A.setTexture2D(Z,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Z.unpackAlignment),H.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,K,C.x,C.y,Y,Mt,Ut,Ft,H.image.data):H.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,K,C.x,C.y,H.mipmaps[0].width,H.mipmaps[0].height,Ut,H.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,K,C.x,C.y,Ut,Ft,H.image),K===0&&Z.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),$.unbindTexture()},this.copyTextureToTexture3D=function(C,H,Z,K,Y=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Mt=C.max.x-C.min.x+1,Ut=C.max.y-C.min.y+1,Ft=C.max.z-C.min.z+1,Ot=_t.convert(K.format),Wt=_t.convert(K.type);let Gt;if(K.isData3DTexture)A.setTexture3D(K,0),Gt=D.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)A.setTexture2DArray(K,0),Gt=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,K.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,K.unpackAlignment);const Ht=D.getParameter(D.UNPACK_ROW_LENGTH),de=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Qe=D.getParameter(D.UNPACK_SKIP_PIXELS),be=D.getParameter(D.UNPACK_SKIP_ROWS),On=D.getParameter(D.UNPACK_SKIP_IMAGES),le=Z.isCompressedTexture?Z.mipmaps[Y]:Z.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,le.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,le.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,C.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,C.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,C.min.z),Z.isDataTexture||Z.isData3DTexture?D.texSubImage3D(Gt,Y,H.x,H.y,H.z,Mt,Ut,Ft,Ot,Wt,le.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(Gt,Y,H.x,H.y,H.z,Mt,Ut,Ft,Ot,le.data)):D.texSubImage3D(Gt,Y,H.x,H.y,H.z,Mt,Ut,Ft,Ot,Wt,le),D.pixelStorei(D.UNPACK_ROW_LENGTH,Ht),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Qe),D.pixelStorei(D.UNPACK_SKIP_ROWS,be),D.pixelStorei(D.UNPACK_SKIP_IMAGES,On),Y===0&&K.generateMipmaps&&D.generateMipmap(Gt),$.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?A.setTextureCube(C,0):C.isData3DTexture?A.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?A.setTexture2DArray(C,0):A.setTexture2D(C,0),$.unbindTexture()},this.resetState=function(){P=0,T=0,S=null,$.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Sa?"display-p3":"srgb",e.unpackColorSpace=ee.workingColorSpace===ho?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Me?Bi:Xl}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Bi?Me:Yn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class ag extends ph{}ag.prototype.isWebGL1Renderer=!0;class wa{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=i}clone(){return new wa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class cg extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class pl extends on{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gs=new re,ml=new re,Hr=[],gl=new Ki,lg=new re,qs=new Re,Ys=new fr;class Aa extends Re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pl(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,lg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gs),gl.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(gl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gs),Ys.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const i=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(i),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),ml.multiplyMatrices(i,gs),qs.matrixWorld=ml,qs.raycast(t,Hr);for(let o=0,a=Hr.length;o<a;o++){const c=Hr[o];c.instanceId=r,c.object=this,e.push(c)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pl(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Ra extends $e{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],u=i[s+1]-h,m=(o-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ct:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new O,s=[],r=[],o=[],a=new O,c=new re;for(let m=0;m<=t;m++){const g=m/t;s[m]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(we(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(we(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ca extends Fn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){const i=e||new ct,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,m=l-this.aY;c=u*h-m*f+this.aX,l=u*f+m*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class hg extends Ca{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Pa(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,m*=h,s(o,a,u,m)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const kr=new O,ea=new Pa,na=new Pa,ia=new Pa;class fo extends Fn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(kr.subVectors(s[0],s[1]).add(s[0]),l=kr);const f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(kr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kr),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),m),_=Math.pow(f.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),ea.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,_,p),na.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,_,p),ia.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(ea.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),na.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),ia.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return i.set(ea.calc(c),na.calc(c),ia.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function _l(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function ug(n,t){const e=1-n;return e*e*t}function fg(n,t){return 2*(1-n)*n*t}function dg(n,t){return n*n*t}function er(n,t,e,i){return ug(n,t)+fg(n,e)+dg(n,i)}function pg(n,t){const e=1-n;return e*e*e*t}function mg(n,t){const e=1-n;return 3*e*e*n*t}function gg(n,t){return 3*(1-n)*n*n*t}function _g(n,t){return n*n*n*t}function nr(n,t,e,i,s){return pg(n,t)+mg(n,e)+gg(n,i)+_g(n,s)}class mh extends Fn{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(nr(t,s.x,r.x,o.x,a.x),nr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vg extends Fn{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(nr(t,s.x,r.x,o.x,a.x),nr(t,s.y,r.y,o.y,a.y),nr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gh extends Fn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xg extends Fn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _h extends Fn{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(er(t,s.x,r.x,o.x),er(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class La extends Fn{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(er(t,s.x,r.x,o.x),er(t,s.y,r.y,o.y),er(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vh extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(_l(a,c.x,l.x,h.x,f.x),_l(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var io=Object.freeze({__proto__:null,ArcCurve:hg,CatmullRomCurve3:fo,CubicBezierCurve:mh,CubicBezierCurve3:vg,EllipseCurve:Ca,LineCurve:gh,LineCurve3:xg,QuadraticBezierCurve:_h,QuadraticBezierCurve3:La,SplineCurve:vh});class Mg extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new io[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new io[s.type]().fromJSON(s))}return this}}class vl extends Mg{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new gh(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new _h(this.currentPoint.clone(),new ct(t,e),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new mh(this.currentPoint.clone(),new ct(t,e),new ct(i,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new vh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new Ca(t,e,i,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ua extends _e{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=we(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,f=new O,u=new ct,m=new O,g=new O,_=new O;let p=0,d=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,m.x=d*1,m.y=-p,m.z=d*0,_.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,m.x=d*1,m.y=-p,m.z=d*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),c.push(m.x,m.y,m.z),_.copy(g)}for(let x=0;x<=e;x++){const M=i+x*h*s,E=Math.sin(M),P=Math.cos(M);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*E,f.y=t[T].y,f.z=t[T].x*P,o.push(f.x,f.y,f.z),u.x=x/e,u.y=T/(t.length-1),a.push(u.x,u.y);const S=c[3*T+0]*E,w=c[3*T+1],v=c[3*T+0]*P;l.push(S,w,v)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const E=M+x*t.length,P=E,T=E+t.length,S=E+t.length+1,w=E+1;r.push(P,T,w),r.push(S,w,T)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ua(t.points,t.segments,t.phiStart,t.phiLength)}}class dr extends _e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new O,h=new ct;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const m=i+f/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pr extends _e{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],m=[];let g=0;const _=[],p=i/2;let d=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(m,2));function x(){const E=new O,P=new O;let T=0;const S=(e-t)/i;for(let w=0;w<=r;w++){const v=[],y=w/r,R=y*(e-t)+t;for(let L=0;L<=s;L++){const B=L/s,U=B*c+a,I=Math.sin(U),N=Math.cos(U);P.x=R*I,P.y=-y*i+p,P.z=R*N,f.push(P.x,P.y,P.z),E.set(I,S,N).normalize(),u.push(E.x,E.y,E.z),m.push(B,1-y),v.push(g++)}_.push(v)}for(let w=0;w<s;w++)for(let v=0;v<r;v++){const y=_[v][w],R=_[v+1][w],L=_[v+1][w+1],B=_[v][w+1];h.push(y,R,B),h.push(R,L,B),T+=6}l.addGroup(d,T,0),d+=T}function M(E){const P=g,T=new ct,S=new O;let w=0;const v=E===!0?t:e,y=E===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,p*y,0),u.push(0,y,0),m.push(.5,.5),g++;const R=g;for(let L=0;L<=s;L++){const U=L/s*c+a,I=Math.cos(U),N=Math.sin(U);S.x=v*N,S.y=p*y,S.z=v*I,f.push(S.x,S.y,S.z),u.push(0,y,0),T.x=I*.5+.5,T.y=N*.5*y+.5,m.push(T.x,T.y),g++}for(let L=0;L<s;L++){const B=P+L,U=R+L;E===!0?h.push(U,U+1,B):h.push(U+1,U,B),w+=3}l.addGroup(d,w,E===!0?1:2),d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Da extends pr{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Da(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ia extends _e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new O,E=new O,P=new O;for(let T=0;T<e.length;T+=3)m(e[T+0],M),m(e[T+1],E),m(e[T+2],P),c(M,E,P,x)}function c(x,M,E,P){const T=P+1,S=[];for(let w=0;w<=T;w++){S[w]=[];const v=x.clone().lerp(E,w/T),y=M.clone().lerp(E,w/T),R=T-w;for(let L=0;L<=R;L++)L===0&&w===T?S[w][L]=v:S[w][L]=v.clone().lerp(y,L/R)}for(let w=0;w<T;w++)for(let v=0;v<2*(T-w)-1;v++){const y=Math.floor(v/2);v%2===0?(u(S[w][y+1]),u(S[w+1][y]),u(S[w][y])):(u(S[w][y+1]),u(S[w+1][y+1]),u(S[w+1][y]))}}function l(x){const M=new O;for(let E=0;E<r.length;E+=3)M.x=r[E+0],M.y=r[E+1],M.z=r[E+2],M.normalize().multiplyScalar(x),r[E+0]=M.x,r[E+1]=M.y,r[E+2]=M.z}function h(){const x=new O;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const E=p(x)/2/Math.PI+.5,P=d(x)/Math.PI+.5;o.push(E,1-P)}g(),f()}function f(){for(let x=0;x<o.length;x+=6){const M=o[x+0],E=o[x+2],P=o[x+4],T=Math.max(M,E,P),S=Math.min(M,E,P);T>.9&&S<.1&&(M<.2&&(o[x+0]+=1),E<.2&&(o[x+2]+=1),P<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function m(x,M){const E=x*3;M.x=t[E+0],M.y=t[E+1],M.z=t[E+2]}function g(){const x=new O,M=new O,E=new O,P=new O,T=new ct,S=new ct,w=new ct;for(let v=0,y=0;v<r.length;v+=9,y+=6){x.set(r[v+0],r[v+1],r[v+2]),M.set(r[v+3],r[v+4],r[v+5]),E.set(r[v+6],r[v+7],r[v+8]),T.set(o[y+0],o[y+1]),S.set(o[y+2],o[y+3]),w.set(o[y+4],o[y+5]),P.copy(x).add(M).add(E).divideScalar(3);const R=p(P);_(T,y+0,x,R),_(S,y+2,M,R),_(w,y+4,E,R)}}function _(x,M,E,P){P<0&&x.x===1&&(o[M]=x.x-1),E.x===0&&E.z===0&&(o[M]=P/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ia(t.vertices,t.indices,t.radius,t.details)}}class Vi extends vl{constructor(t){super(t),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new vl().fromJSON(s))}return this}}const yg={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=xh(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,u,m;if(i&&(r=wg(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)f=n[g],u=n[g+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);m=Math.max(l-a,h-c),m=m!==0?32767/m:0}return cr(r,o,e,a,c,m,0),o}};function xh(n,t,e,i,s){let r,o;if(s===Og(n,t,e,i)>0)for(r=t;r<e;r+=i)o=xl(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=xl(r,n[r],n[r+1],o);return o&&po(o,o.next)&&(hr(o),o=o.next),o}function Wi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(po(e,e.next)||he(e.prev,e,e.next)===0)){if(hr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function cr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Lg(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Eg(n,i,s,r):Sg(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),hr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=bg(Wi(n),t,e),cr(n,t,e,i,s,r,2)):o===2&&Tg(n,t,e,i,s,r):cr(Wi(n),t,e,i,s,r,1);break}}}function Sg(n){const t=n.prev,e=n,i=n.next;if(he(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l;let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=m&&bs(s,a,r,c,o,l,g.x,g.y)&&he(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Eg(n,t,e,i){const s=n.prev,r=n,o=n.next;if(he(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,m=a<c?a<l?a:l:c<l?c:l,g=h<f?h<u?h:u:f<u?f:u,_=a>c?a>l?a:l:c>l?c:l,p=h>f?h>u?h:u:f>u?f:u,d=ma(m,g,t,e,i),x=ma(_,p,t,e,i);let M=n.prevZ,E=n.nextZ;for(;M&&M.z>=d&&E&&E.z<=x;){if(M.x>=m&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&bs(a,h,c,f,l,u,M.x,M.y)&&he(M.prev,M,M.next)>=0||(M=M.prevZ,E.x>=m&&E.x<=_&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&bs(a,h,c,f,l,u,E.x,E.y)&&he(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;M&&M.z>=d;){if(M.x>=m&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&bs(a,h,c,f,l,u,M.x,M.y)&&he(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;E&&E.z<=x;){if(E.x>=m&&E.x<=_&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&bs(a,h,c,f,l,u,E.x,E.y)&&he(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function bg(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!po(s,r)&&Mh(s,i,i.next,r)&&lr(s,r)&&lr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),hr(i),hr(i.next),i=n=r),i=i.next}while(i!==n);return Wi(i)}function Tg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ig(o,a)){let c=yh(o,a);o=Wi(o,o.next),c=Wi(c,c.next),cr(o,t,e,i,s,r,0),cr(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function wg(n,t,e,i){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=xh(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Dg(l));for(s.sort(Ag),r=0;r<s.length;r++)e=Rg(s[r],e);return e}function Ag(n,t){return n.x-t.x}function Rg(n,t){const e=Cg(n,t);if(!e)return t;const i=yh(e,n);return Wi(i,i.next),Wi(e,e.next)}function Cg(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&bs(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),lr(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Pg(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Pg(n,t){return he(n.prev,n,t.prev)<0&&he(t.next,n,n.next)<0}function Lg(n,t,e,i){let s=n;do s.z===0&&(s.z=ma(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ug(s)}function Ug(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function ma(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Dg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function bs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ig(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ng(n,t)&&(lr(n,t)&&lr(t,n)&&Fg(n,t)&&(he(n.prev,n,t.prev)||he(n,t.prev,t))||po(n,t)&&he(n.prev,n,n.next)>0&&he(t.prev,t,t.next)>0)}function he(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function po(n,t){return n.x===t.x&&n.y===t.y}function Mh(n,t,e,i){const s=Wr(he(n,t,e)),r=Wr(he(n,t,i)),o=Wr(he(e,i,n)),a=Wr(he(e,i,t));return!!(s!==r&&o!==a||s===0&&Vr(n,e,t)||r===0&&Vr(n,i,t)||o===0&&Vr(e,n,i)||a===0&&Vr(e,t,i))}function Vr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Wr(n){return n>0?1:n<0?-1:0}function Ng(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Mh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function lr(n,t){return he(n.prev,n,n.next)<0?he(n,t,n.next)>=0&&he(n,n.prev,t)>=0:he(n,t,n.prev)<0||he(n,n.next,t)<0}function Fg(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function yh(n,t){const e=new ga(n.i,n.x,n.y),i=new ga(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function xl(n,t,e,i){const s=new ga(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function hr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ga(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Og(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class ui{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return ui.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Ml(t),yl(i,t);let o=t.length;e.forEach(Ml);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,yl(i,e[c]);const a=yg.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Ml(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function yl(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class mo extends _e{constructor(t=new Vi([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Bg;let M,E=!1,P,T,S,w;d&&(M=d.getSpacedPoints(h),E=!0,u=!1,P=d.computeFrenetFrames(h,!1),T=new O,S=new O,w=new O),u||(p=0,m=0,g=0,_=0);const v=a.extractPoints(l);let y=v.shape;const R=v.holes;if(!ui.isClockWise(y)){y=y.reverse();for(let D=0,ht=R.length;D<ht;D++){const Q=R[D];ui.isClockWise(Q)&&(R[D]=Q.reverse())}}const B=ui.triangulateShape(y,R),U=y;for(let D=0,ht=R.length;D<ht;D++){const Q=R[D];y=y.concat(Q)}function I(D,ht,Q){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(ht,Q)}const N=y.length,W=B.length;function k(D,ht,Q){let ot,$,At;const dt=D.x-ht.x,A=D.y-ht.y,b=Q.x-D.x,G=Q.y-D.y,rt=dt*dt+A*A,st=dt*G-A*b;if(Math.abs(st)>Number.EPSILON){const nt=Math.sqrt(rt),bt=Math.sqrt(b*b+G*G),vt=ht.x-A/nt,St=ht.y+dt/nt,Dt=Q.x-G/bt,tt=Q.y+b/bt,q=((Dt-vt)*G-(tt-St)*b)/(dt*G-A*b);ot=vt+dt*q-D.x,$=St+A*q-D.y;const Rt=ot*ot+$*$;if(Rt<=2)return new ct(ot,$);At=Math.sqrt(Rt/2)}else{let nt=!1;dt>Number.EPSILON?b>Number.EPSILON&&(nt=!0):dt<-Number.EPSILON?b<-Number.EPSILON&&(nt=!0):Math.sign(A)===Math.sign(G)&&(nt=!0),nt?(ot=-A,$=dt,At=Math.sqrt(rt)):(ot=dt,$=A,At=Math.sqrt(rt/2))}return new ct(ot/At,$/At)}const V=[];for(let D=0,ht=U.length,Q=ht-1,ot=D+1;D<ht;D++,Q++,ot++)Q===ht&&(Q=0),ot===ht&&(ot=0),V[D]=k(U[D],U[Q],U[ot]);const J=[];let z,et=V.concat();for(let D=0,ht=R.length;D<ht;D++){const Q=R[D];z=[];for(let ot=0,$=Q.length,At=$-1,dt=ot+1;ot<$;ot++,At++,dt++)At===$&&(At=0),dt===$&&(dt=0),z[ot]=k(Q[ot],Q[At],Q[dt]);J.push(z),et=et.concat(z)}for(let D=0;D<p;D++){const ht=D/p,Q=m*Math.cos(ht*Math.PI/2),ot=g*Math.sin(ht*Math.PI/2)+_;for(let $=0,At=U.length;$<At;$++){const dt=I(U[$],V[$],ot);lt(dt.x,dt.y,-Q)}for(let $=0,At=R.length;$<At;$++){const dt=R[$];z=J[$];for(let A=0,b=dt.length;A<b;A++){const G=I(dt[A],z[A],ot);lt(G.x,G.y,-Q)}}}const X=g+_;for(let D=0;D<N;D++){const ht=u?I(y[D],et[D],X):y[D];E?(S.copy(P.normals[0]).multiplyScalar(ht.x),T.copy(P.binormals[0]).multiplyScalar(ht.y),w.copy(M[0]).add(S).add(T),lt(w.x,w.y,w.z)):lt(ht.x,ht.y,0)}for(let D=1;D<=h;D++)for(let ht=0;ht<N;ht++){const Q=u?I(y[ht],et[ht],X):y[ht];E?(S.copy(P.normals[D]).multiplyScalar(Q.x),T.copy(P.binormals[D]).multiplyScalar(Q.y),w.copy(M[D]).add(S).add(T),lt(w.x,w.y,w.z)):lt(Q.x,Q.y,f/h*D)}for(let D=p-1;D>=0;D--){const ht=D/p,Q=m*Math.cos(ht*Math.PI/2),ot=g*Math.sin(ht*Math.PI/2)+_;for(let $=0,At=U.length;$<At;$++){const dt=I(U[$],V[$],ot);lt(dt.x,dt.y,f+Q)}for(let $=0,At=R.length;$<At;$++){const dt=R[$];z=J[$];for(let A=0,b=dt.length;A<b;A++){const G=I(dt[A],z[A],ot);E?lt(G.x,G.y+M[h-1].y,M[h-1].x+Q):lt(G.x,G.y,f+Q)}}}j(),it();function j(){const D=s.length/3;if(u){let ht=0,Q=N*ht;for(let ot=0;ot<W;ot++){const $=B[ot];xt($[2]+Q,$[1]+Q,$[0]+Q)}ht=h+p*2,Q=N*ht;for(let ot=0;ot<W;ot++){const $=B[ot];xt($[0]+Q,$[1]+Q,$[2]+Q)}}else{for(let ht=0;ht<W;ht++){const Q=B[ht];xt(Q[2],Q[1],Q[0])}for(let ht=0;ht<W;ht++){const Q=B[ht];xt(Q[0]+N*h,Q[1]+N*h,Q[2]+N*h)}}i.addGroup(D,s.length/3-D,0)}function it(){const D=s.length/3;let ht=0;gt(U,ht),ht+=U.length;for(let Q=0,ot=R.length;Q<ot;Q++){const $=R[Q];gt($,ht),ht+=$.length}i.addGroup(D,s.length/3-D,1)}function gt(D,ht){let Q=D.length;for(;--Q>=0;){const ot=Q;let $=Q-1;$<0&&($=D.length-1);for(let At=0,dt=h+p*2;At<dt;At++){const A=N*At,b=N*(At+1),G=ht+ot+A,rt=ht+$+A,st=ht+$+b,nt=ht+ot+b;Et(G,rt,st,nt)}}}function lt(D,ht,Q){c.push(D),c.push(ht),c.push(Q)}function xt(D,ht,Q){yt(D),yt(ht),yt(Q);const ot=s.length/3,$=x.generateTopUV(i,s,ot-3,ot-2,ot-1);wt($[0]),wt($[1]),wt($[2])}function Et(D,ht,Q,ot){yt(D),yt(ht),yt(ot),yt(ht),yt(Q),yt(ot);const $=s.length/3,At=x.generateSideWallUV(i,s,$-6,$-3,$-2,$-1);wt(At[0]),wt(At[1]),wt(At[3]),wt(At[1]),wt(At[2]),wt(At[3])}function yt(D){s.push(c[D*3+0]),s.push(c[D*3+1]),s.push(c[D*3+2])}function wt(D){r.push(D.x),r.push(D.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return zg(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new io[s.type]().fromJSON(s)),new mo(i,t.options)}}const Bg={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,c),new ct(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],m=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ct(o,1-c),new ct(l,1-f),new ct(u,1-g),new ct(_,1-d)]:[new ct(a,1-c),new ct(h,1-f),new ct(m,1-g),new ct(p,1-d)]}};function zg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class go extends Ia{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new go(t.radius,t.detail)}}class so extends _e{constructor(t=new Vi([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2));function l(h){const f=s.length/3,u=h.extractPoints(e);let m=u.shape;const g=u.holes;ui.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,d=g.length;p<d;p++){const x=g[p];ui.isClockWise(x)===!0&&(g[p]=x.reverse())}const _=ui.triangulateShape(m,g);for(let p=0,d=g.length;p<d;p++){const x=g[p];m=m.concat(x)}for(let p=0,d=m.length;p<d;p++){const x=m[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,d=_.length;p<d;p++){const x=_[p],M=x[0]+f,E=x[1]+f,P=x[2]+f;i.push(M,E,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Gg(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new so(i,t.curveSegments)}}function Gg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class gi extends _e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new O,u=new O,m=[],g=[],_=[],p=[];for(let d=0;d<=i;d++){const x=[],M=d/i;let E=0;d===0&&o===0?E=.5/e:d===i&&c===Math.PI&&(E=-.5/e);for(let P=0;P<=e;P++){const T=P/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),p.push(T+E,1-M),x.push(l++)}h.push(x)}for(let d=0;d<i;d++)for(let x=0;x<e;x++){const M=h[d][x+1],E=h[d][x],P=h[d+1][x],T=h[d+1][x+1];(d!==0||o>0)&&m.push(M,E,T),(d!==i-1||c<Math.PI)&&m.push(E,P,T)}this.setIndex(m),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class zi extends _e{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new O,f=new O,u=new O;for(let m=0;m<=i;m++)for(let g=0;g<=s;g++){const _=g/s*r,p=m/i*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(_),f.y=(t+e*Math.cos(p))*Math.sin(_),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=s;g++){const _=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,d=(s+1)*(m-1)+g,x=(s+1)*m+g;o.push(_,p,x),o.push(p,d,x)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class mr extends _e{constructor(t=new La(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new O,c=new O,l=new ct;let h=new O;const f=[],u=[],m=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(m,2));function _(){for(let M=0;M<e;M++)p(M);p(r===!1?e:0),x(),d()}function p(M){h=t.getPointAt(M/e,h);const E=o.normals[M],P=o.binormals[M];for(let T=0;T<=s;T++){const S=T/s*Math.PI*2,w=Math.sin(S),v=-Math.cos(S);c.x=v*E.x+w*P.x,c.y=v*E.y+w*P.y,c.z=v*E.z+w*P.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function d(){for(let M=1;M<=e;M++)for(let E=1;E<=s;E++){const P=(s+1)*(M-1)+(E-1),T=(s+1)*M+(E-1),S=(s+1)*M+E,w=(s+1)*(M-1)+E;g.push(P,T,w),g.push(T,S,w)}}function x(){for(let M=0;M<=e;M++)for(let E=0;E<=s;E++)l.x=M/e,l.y=E/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new mr(new io[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class _i extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sh extends $i{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new zt(16777215),this.specular=new zt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Eh extends $i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bh extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class Hg extends bh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const sa=new re,Sl=new O,El=new O;class kg{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ba,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Sl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sl),El.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(El),e.updateMatrixWorld(),sa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Vg extends kg{constructor(){super(new ah(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bl extends bh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Vg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ma}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ma);const Zs=new O;function hn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Zs.copy(t),Zs[i]=0,Zs.normalize();const l=.5*o/(o+a),h=1-Zs.angleTo(n)/c;return Math.sign(Zs[e])===1?h*l:a/(o+a)+l+l*(1-h)}class Wg extends Mi{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new O,c=new O,l=new O(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,m=h.length/6,g=new O,_=.5/s;for(let p=0,d=0;p<h.length;p+=3,d+=2)switch(a.fromArray(h,p),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[p+0]=l.x*Math.sign(a.x)+c.x*r,h[p+1]=l.y*Math.sign(a.y)+c.y*r,h[p+2]=l.z*Math.sign(a.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),u[d+0]=hn(g,c,"z","y",r,i),u[d+1]=1-hn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),u[d+0]=1-hn(g,c,"z","y",r,i),u[d+1]=1-hn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),u[d+0]=1-hn(g,c,"x","z",r,t),u[d+1]=hn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),u[d+0]=1-hn(g,c,"x","z",r,t),u[d+1]=1-hn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),u[d+0]=1-hn(g,c,"x","y",r,t),u[d+1]=1-hn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),u[d+0]=hn(g,c,"x","y",r,t),u[d+1]=1-hn(g,c,"y","x",r,e);break}}}function Xg(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new _e;let l=0;for(let h=0;h<n.length;++h){const f=n[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0;const f=[];for(let u=0;u<n.length;++u){const m=n[u].index;for(let g=0;g<m.count;++g)f.push(m.getX(g)+h);h+=n[u].attributes.position.count}c.setIndex(f)}for(const h in r){const f=Tl(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const m=[];for(let _=0;_<o[h].length;++_)m.push(o[h][_][u]);const g=Tl(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Tl(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}const o=new t(r);let a=0;for(let l=0;l<n.length;++l)o.set(n[l].array,a),a+=n[l].array.length;const c=new on(o,e,i);return s!==void 0&&(c.gpuType=s),c}const vi=(n=0,t=0,e=0)=>new O(n,t,e),{sin:Qt,cos:pe,max:Xe,min:Th,abs:Os,sqrt:qg,PI:xi,exp:wh,pow:Cn}=Math,Ce=xi*2,Ts=(n,t,e)=>n+(t-n)*e,me=n=>Th(1,Xe(0,n)),fe=n=>wh(-n*n),ge=n=>new zt(n),Yg=()=>new _i({vertexColors:!0,roughness:.78,side:Ze});class Xi{constructor(){this.parts=[]}add(t,e){const{position:i}=t.attributes,s=new Float32Array(3*i.count),r=typeof e!="function"&&ge(e);for(let o=0;o<i.count;o++)(r||e(i.getX(o),i.getY(o),i.getZ(o),o)).toArray(s,o*3);return t.deleteAttribute("uv"),t.setAttribute("color",new on(s,3)),this.parts.push(t),t}grid(t,e,i,s){const r=[],o=[],a=[];for(let l=0;l<=e;l++)for(let h=0;h<=t;h++){const f=h/t,u=l/e,m=l*(t+1)+h,g=m+t+1;r.push(i(f,u)),a.push(typeof s=="function"?s(f,u):ge(s)),h<t&&l<e&&o.push(m,m+1,g,g,m+1,g+1)}const c=new _e().setFromPoints(r);return c.setIndex(o),c.computeVertexNormals(),this.add(c,(l,h,f,u)=>a[u])}ball(t,e,i,s,r,o,a,c=0,l=10){this.add(new gi(1,l,Math.max(5,Math.round(.7*l))).scale(s,r,o).rotateZ(c).translate(t,e,i),a)}path(t,e,i,s=12,r=6,o=!1){const a=new fo(t.map(c=>vi(...c)),o);return this.add(new mr(a,s,e,r,o),i)}build(t,e,i=Yg()){const s=Xg(this.parts),r=new Re(s,i);return r.name=e,r.castShadow=!0,t.add(r),this.parts.length=0,r}}const Ai=[[-223,1,60,60],[-215,50,112,-3],[-195,93,147,-53],[-165,134,169,-101],[-129,166,180,-141],[-86,192,187,-174],[-47,202,193,-189],[0,204,195,-202],[48,205,196,-207],[105,197,188,-197],[166,170,155,-174],[215,107,98,-128],[238,59,50,-78],[245,1,-10,-10]];function Ls(n,t){let e=0;for(;e<Ai.length-2&&n>Ai[e+1][0];)e++;const i=Ai[Xe(0,e-1)],s=Ai[e],r=Ai[e+1],o=Ai[Th(e+2,Ai.length-1)],a=r[0]-s[0],c=(n-s[0])/a,l=1-c,h=(r[t]-i[t])*a/(r[0]-i[0]),f=(o[t]-s[t])*a/(o[0]-s[0]);return s[t]*l*l*(1+2*c)+r[t]*c*c*(1+2*l)+l*c*(l*h-c*f)}function _a(n,t,e){const i=Os(n),s=Ls(t,1)*(e?1-.076*fe((t+141)/81):1),r=qg(Xe(0,1-(n/s)**2)),o=Ls(t,2),a=Ls(t,3),c=(o+a)/2+(o-a)/2*Cn(r,.8),l=(e?24:29)*fe(i/25)*fe((t+46)/17),h=15*fe(i/19)*fe((t+22)/49)+l+9*fe((i-21)/13)*fe((t+53)/11),f=(e?8:11)*fe((t+103)/28)*fe(i/61),m=fe((i-83)/48)*(9*fe(t/29)-5*fe((t-32)/19)+5*fe((t-56)/18)),g=11*fe((i-114)/52)*fe((t+62)/42);return c+r*(h+f+m+g)}function Zg(n,t){const e=document.createElement("canvas");e.width=e.height=640;const i=e.getContext("2d"),s=new Ra(e);s.colorSpace=Me;const r=[],o=[],a=[],c=49,l=64;for(let S=0;S<=c;S++){const w=Ts(-223,245,S/c),v=Ls(w,1)*(t?1-.076*fe((w+141)/81):1),y=Ls(w,3),R=Ls(w,2);for(let L=0;L<=l;L++){let B=L/l*Ce-xi;B-=.48*Qt(B);const U=Qt(B)*v,I=pe(B)>=0?_a(U,w,t):(R+y)/2+pe(B)*(R-y)/2;r.push(vi(U,w,I)),o.push(pe(B)>-.02?.5+U/512:B>0?.995:.005,.5+w/512);const N=S*(l+1)+L,W=N+l+1;L<l&&S<c&&a.push(N,N+1,W,W,N+1,W+1)}}const h=new _e().setFromPoints(r);h.setIndex(a),h.setAttribute("uv",new Xt(o,2)),h.computeVertexNormals(),h.morphTargetsRelative=!0;const f=[],u=[];for(const S of r){const w=fe(S.x/83)*me((S.z+50)/180),v=w*me((-S.y-80)/85);f.push(0,-11*v,-4*v);const y=w*fe((S.y+103)/22)*fe(S.x/29);u.push(-.1*S.x*y,0,15*y)}h.morphAttributes.position=[new Xt(f,3),new Xt(u,3)];const m=new Re(h,new _i({map:s,roughness:.93}));m.name="Portrait",m.castShadow=!0,n.add(m);const g=i,_=(S,w,v,y,R)=>{g.fillStyle=R,g.beginPath(),g.ellipse(S,w,v,y,0,0,Ce),g.fill()};function p(S,w,v,y,R){g.save(),g.translate(S,w),g.scale(v,y);const L=g.createRadialGradient(0,0,0,0,0,1);L.addColorStop(0,R),L.addColorStop(1,R.slice(0,7)+"00"),_(0,0,1,1,L),g.restore()}function d(S,w){g.fillStyle=w,g.fill(new Path2D(S))}function x(S,w,v){g.strokeStyle=w,g.lineWidth=v,g.lineCap="round",g.stroke(new Path2D(S))}function M(S,w,v){const y=g.createLinearGradient(0,S,0,w);return v.forEach((R,L)=>y.addColorStop(L/(v.length-1),R)),y}function E(S,w){g.save(),g.translate(84*S,0),g.scale(S,1);const{blink:v,shock:y,smug:R,shy:L,laugh:B,happy:U,sad:I,cold:N,look:W,wink:k}=w,V=me(1-v-B*.94-(S===1?k:0)),J=(t?35:26)+(t?10:21)*y-10*R-9*N-5*L+4*I,z=3+V*J,et=(t?8:4)+10*N+5*R-16*I,X=-2-2*y+5*L,j=X-z,it=X+z*.66-5*U,gt="M -51 7 C -32 "+j+" 15 "+(j-6)+" 51 "+-et,lt=gt+" Q 17 "+it+" -14 "+it*.88+" Q -37 "+it*.81+" -51 7 Z";if(p(8,-10,68,42,"#b348584a"),V>.14){g.save(),g.clip(new Path2D(lt)),g.fillStyle=M(-22,15,["#b5a4b8","#fff1eb","#fffefa"]),g.fillRect(-58,-46,118,95);const xt=(t?26:22)-7*y;g.translate(S*W-3,-3-4*y+4*L),g.scale(1,1.18),_(0,0,xt,xt,"#261525"),_(0,0,xt-3,xt-3,M(-16,24,t?["#201733","#522638","#b74422","#ffa420"]:["#170f29","#3b2235","#7d3627","#ffb34a"])),_(0,-2,xt*.55,xt*.68,"#1b1325"),_(-S*8,-10,6,5.6,"#fffaf1"),_(S*10,6,2.8,2.8,"#fff7df"),g.restore(),x("M 12 "+(it*.74-et*.12)+" Q 31 "+(it*.62-et*.31)+" 51 "+-et,"#84413f",2.5);const Et=t?16:6;d(gt+" L "+(51+Et)+" "+(-et-10)+" Q 57 "+(-et-8)+" 53 "+(-et-7)+" C 19 "+(j-18)+" -30 "+(j-8)+" -51 7 Z","#281624"),t&&(d("M 34 "+(-et-11)+" l 17 -11 l -5 15 Z","#281624"),d("M 45 "+(-et-6)+" l 17 -10 l -9 15 Z","#281624")),x("M -38 "+(j*.62-7)+" Q -12 "+(j-12)+" 16 "+(j-11),"#9b4b465e",2.5)}else{const xt=8-28*Xe(B,k);d("M -47 6 Q 9 "+(xt-17)+" 59 -4 Q 9 "+(xt+3)+" -47 6","#2a1421")}g.translate(0,(t?-70:-59)-18*y-(S===1?19:-6)*R+7*N+5*L-6*U),g.rotate((t?-.01:.04)-N*.3+I*.37+L*.14-(S===1?.03:.23)*R),d(t?"M-48 5 C -48 -2 -40 -5 -26 -6 Q 26 -18 53 9 Q 22 -6 -19 4 Q -45 11 -48 5":"M-51 6 Q -51 -4 -37 -7 C 5 -17 30 -21 56 8 Q 20 -5 -5 4 L-40 14 Q-50 15 -51 6",t?"#4a2631":"#291925"),g.restore()}function P(S){const{shock:w,smug:v,shy:y,laugh:R,happy:L,sad:B,cold:U,talk:I,pout:N}=S;g.save(),g.translate(t?0:v*7,103+w*6),g.rotate((t?.02:-.06)-v*.13);const W=t?0:me(.13+.71*v+w*.8-L*.8);if(N>.5){const it=5+I*11;d("M-21 -1 C -9 -22 -4 -22 0 -16 C 12 -23 15 -7 23 2 Q 2 29 -21 -1",M(-20,17,["#b34348","#e87469","#f98679"])),_(0,0,12,it,"#612136"),x("M -5 10 Q -1 13 5 11","#ffb599",3),g.restore();return}const k=(t?65:52)+L*9+9*R-18*y-14*U-31*w,V=Xe(20,k*(1-W*.56)),J=(t?12:9)+L*5+10*v-22*B-11*U-12*w,z=Xe(1,(t?22:3)+I*(t?20:26)+26*L+15*R+29*w-22*y-23*U-17*B);g.scale(V/60,1);const et=-J,X="M -60 "+et+" Q -33 "+(-z*.2+J*.33)+" 0 "+-z*.24+" Q 25 "+(-z*.26+J*.23)+" 60 "+(et-v*10),j=X+" C 39 "+(z*1.17+J*.23)+" -36 "+(z*1.17+J*.23)+" -60 "+et+" Z";if(p(0,0,82,23+z*.39,"#f4646577"),g.save(),g.clip(new Path2D(j)),g.fillStyle="#571429",g.fillRect(-61,-60,122,162),z>9&&w<.5){const it=z*.12+4;d("M -58 "+(et-12)+" L 58 "+(et-12)+" L 43 "+(it-5)+" Q 4 "+(it+8)+" -43 "+(it-4)+" Z",M(-14,12,["#d6bec0","#fffcdf","#ffffff"]))}z>18&&_(0,z*.91,36,z*.36,"#ed5a6c"),g.restore(),x(X,"#692138",t?4:5),x("M -13 "+(z*.85+8)+" Q 0 "+(z*.85+12)+" 14 "+(z*.85+7),"#dd7363",3),W>.53&&(g.globalAlpha=.18*W,d("M-47 0 Q -17 -27 0 -14 Q 23 -22 39 0 Q 24 -7 0 -5 Q -20 -7 -47 0","#ce5160")),g.restore()}let T="";return S=>{m.morphTargetInfluences[0]=me(.7*S.talk+.53*S.happy+.4*S.shock),m.morphTargetInfluences[1]=S.pout;const w=Object.values(S).map(v=>Math.round(v*12)).join(":");if(w!==T){T=w,g.setTransform(1.25,0,0,1.25,320,320),g.fillStyle=M(-256,256,t?["#d77856","#ffb891","#ffba94","#ffb08a","#eb855f"]:["#d38962","#ffc49d","#ffc099","#ffbb93","#e9936c"]),g.fillRect(-256,-256,512,512);for(const v of[-1,1]){p(122*v,53,77,45,"#fc546884"),g.globalAlpha=me(.08+.84*S.shy+.51*S.happy),p(102*v,50,107,61,"#fa1b57cc"),g.globalAlpha=t?.65:.42;for(let y=0;y<3;y++)x("M "+v*(107+y*14)+" 54 l 6 -10","#f83f5d",3.5);g.globalAlpha=1,_(v*142,40,6,3,"#ffe2bb"),E(v,S),_(v*18,59,5.4,2.3,"#ba5c52")}p(0,43,34,23,"#ed68508d"),_(-4,41,7,3,"#ffdeb7"),t?_(128,76,2.4,2.4,"#8d4f48"):(d("M -148 58 L -113 103 L -133 86 Z","#b5504e"),x("M -144 84 L -129 77 M -136 93 L -119 86","#b35249",2.8)),P(S),s.needsUpdate=!0}}}function _s(n,t,e,i,s=0,r=0){const o=new fo(t.map(m=>vi(...m))),a=10,c=12,l=[];let h;for(let m=0;m<=c;m++){const g=m/c,_=o.getPoint(g),p=o.getTangent(g);let d=_.clone().sub(vi(0,6,-24)).normalize(),x=p.clone().cross(d).normalize();h&&x.dot(h)<0&&x.negate(),d=x.clone().cross(p).normalize(),h=x.clone();const M=Cn(Xe(.001,Qt(xi*Cn(g,.79))),.67);l.push([_,x.multiplyScalar(M*e),d.multiplyScalar(M*i)])}const f=ge(s?2693675:1512481),u=ge(s?7619162:4737127);n.grid(a,c,(m,g)=>{const[_,p,d]=l[Math.round(g*c)];return _.clone().addScaledVector(p,Qt(m*Ce)).addScaledVector(d,pe(m*Ce))},(m,g)=>{const _=Xe(0,pe(m*Ce)),p=fe((g-.45-.035*pe(r*4)-.05*Qt(m*Ce))/.095);return f.clone().lerp(u,.055*(r%3)+.1*_+.32*_*p).multiplyScalar(.55+.48*_+.23*Qt(xi*g))})}function jg(n,t){const e=new Xi,i=n?2561572:1578274,s=n?5253948:2894656,r=c=>{const l=Xe(0,pe(c));return(n?-112:-45)+(n?254:186)*Cn(l,1.35)-Cn(Xe(0,-pe(c)),.48)*(n?106:145)};e.grid(54,14,(c,l)=>{const h=c*Ce,f=r(h),u=Ts(Math.acos((f-18)/243),0,l),m=Qt(u)*215,g=Qt(u)*218,_=n?me((-pe(h)+.33)*2)*me(-pe(u)*1.29):0;return vi(Qt(h)*(m+33*_),18+243*pe(u),-12+pe(h)*(g+46*_))},(c,l)=>ge(i).lerp(ge(s),(.5+.5*pe(c*Ce*17))*fe((l-.55)/.25)));for(let c=0;c<12;c++){const l=1.23+c*(Ce-2.46)/11,h=(g,_,p=0)=>[Qt(l+p)*g,_,-13+pe(l+p)*g],f=pe(c*3.5)*9,u=Cn(me(-pe(l)*1.18),.6),m=n?[h(58,251,.2),h(182,166,.06),h(222,28),h(218,-123+f,-.05),h(146,-196-37*u+f,-.088)]:[h(44,254,.61),h(178,165,.19),h(220,45,.04),h(194,-59-56*u+f,-.04),h(127-4*u,-77-124*u+f,-.12)];_s(e,m,n?55:50,n?16:14,n,c)}for(const c of[-1,1])n?(_s(e,[[c*71,206,110],[c*182,131,92],[c*198,17,90],[c*189,-105,85],[c*129,-194,105]],40,20,1,3),_s(e,[[c*122,164,117],[c*187,79,93],[c*176,-45,116],[c*188,-137,92]],25,14,1,4)):(_s(e,[[c*86,195,130],[c*179,130,104],[c*195,39,83],[c*201,-18,62]],42,16,0,4),_s(e,[[c*90,192,115],[c*186,124,96],[c*202,60,69],[c*201,10,51]],32,20,0,1));const o=n?[[[[-58,199,86],[-21,199,155],[84,150,182],[162,101,125],[203,4,68]],60,31],[[[-49,176,131],[-1,160,185],[96,117,169],[146,56,147]],38,20],[[[-36,162,150],[1,134,195],[53,113,187],[79,86,176]],19,11],[[[-49,219,69],[-105,188,133],[-153,120,138],[-193,31,98]],50,26],[[[-35,221,102],[-65,173,165],[-141,115,156],[-163,54,129]],38,25],[[[-40,179,139],[-77,139,183],[-115,111,167],[-152,76,144]],23,13],[[[-9,171,167],[-43,143,179],[-59,105,189],[-98,83,176]],16,12]]:[[[[-94,170,111],[-62,255,102],[58,251,74],[151,190,36],[220,203,-20]],61,34],[[[-74,183,126],[-14,222,161],[115,198,123],[199,152,51],[235,130,-36]],55,31],[[[-83,161,146],[-24,177,193],[92,164,183],[181,98,111],[211,30,62]],44,28],[[[-82,146,163],[-35,140,203],[45,130,199],[109,144,184],[178,127,138]],30,19],[[[-83,137,158],[-59,117,181],[-37,103,203],[10,112,201]],15,9],[[[-65,219,37],[-124,210,74],[-201,151,47],[-217,46,8]],53,36],[[[-74,182,103],[-136,167,136],[-178,106,113],[-206,77,90]],51,27],[[[-70,163,144],[-126,143,165],[-154,94,143],[-170,53,119]],26,15],[[[-75,171,139],[-117,139,167],[-137,104,146],[-143,75,141]],18,14],[[[0,242,12],[75,269,-33],[163,233,-38],[198,219,-103]],30,25]];for(const[c,[l,h,f]]of o.entries())_s(e,l,h,f,n,c);return e.build(t,"Comb lines",new _i({vertexColors:!0,roughness:.76,metalness:.04,side:Ze}))}const Di=16760133,Jg=14843947,Wn=16772504,Kg=9715746;function $g(n,t){const e=new Xi,i=[];for(const r of[-1,1]){if(!n){e.ball(r*203,-36,-8,38,57,28,16360318,-r*.19,16),e.ball(r*214,-32,12,19,36,10,14181719,-r*.12),e.ball(r*210,-46,20,11,20,8,16756363,-r*.69),e.path([[199*r,-8,20],[225*r,-4,16],[227*r,-26,22],[216*r,-48,23]],4,16758418);continue}const o=(c,l)=>{const h=Ce*c,f=175+267*l,u=69*Cn(Xe(1e-4,1-l),.8)*(.79+.44*Qt(l*xi)),m=-51+129*l+16*Qt(2*xi*(l-.46)),g=1-55*l+27*pe(h)*Cn(1-l,.55),_=34*Cn(Xe(0,1-l),.8)*fe((Os(Qt(h))-.74)/.21)*Xe(0,pe(h));return vi(r*f,m+u*Qt(h),g+_)};e.grid(20,14,o,(c,l)=>{const h=Os(Qt(c*Ce)),f=me((h-.24)*1.73),u=ge(7843129).lerp(ge(14870123),me(.1+.49*l+.22*Qt(Ce*c)));return ge(8418603).lerp(ge(16763466),l).lerp(u,pe(Ce*c)>0?f:1)});const a=[];for(let c=0;c<=10;c++)a.push(o(.157,.04+c*.085).toArray());e.path(a,4,16768373,16);for(let c=0;c<2;c++){const l=new Xi,h=o(.88,c===0?.283:.45),f=c===0?24:14;l.ball(0,0,0,8,8,7,Wn),l.ball(0,0,5,5,5,5,c?16763208:10749234),l.add(new zi(f,c===0?5.5:4.5,7,18).scale(.83,1,.91).rotateY(.29*r).translate(0,-f,-2),(m,g,_)=>ge(Di).lerp(ge(Wn),me(.45+.035*m+.03*_)));const u=l.build(t,"Pierced gold");u.position.copy(h),u.position.y+=6,u.userData.anchorY=u.position.y,i.push(u)}}return{outer:e.build(t,"Ears"),rings:i}}function Qg(n){const t=new Xi,e=new Xi;for(const s of[-1,1]){const r=(a,c)=>[s*a,c,226-.00135*a*a],o=[[27,37],[97,43],[166,41],[176,26],[171,-29],[155,-43],[82,-46],[31,-40],[19,-22],[17,20]].map(a=>r(...a));e.path(o,6.7,(a,c)=>ge(4792370).lerp(ge(2627628),me(.5+.02*c)),48,8,!0),e.path([[20,35],[46,41],[132,42],[184,38]].map(a=>r(...a)),5,3678515,24),e.path([[s*178,29,183],[s*200,29,119],[s*215,24,42],[s*239,-3,-5]],6,3808560,15),e.ball(s*176,28,191,7,7,6,Wn),e.path([[s*183,32,165],[s*188,32,155],[s*192,31,142]],6.6,Di,5),e.path([[31,-41],[82,-46],[139,-45],[157,-42]].map(([a,c])=>{const l=r(a,c);return l[2]+=6,l}),1.7,Di,16,5),t.grid(13,8,(a,c)=>{const l=12*Cn(1.001-c,.73),h=s*(67+6*c),f=-126+35*c;return vi(h+l*Qt(Ce*a),f,_a(h,f,!0)+.8+l*pe(Ce*a)+12*c)},(a,c)=>ge(16755792).lerp(ge(16777190),me(c*2+.3))),t.ball(s*67,-126,_a(67,-126,!0)+.7,12,6,11,16760928)}e.path([[-20,20,225],[0,24,231],[20,20,225]],5.5,3940656),t.build(n,"Ivory");const i=e.build(n,"Spectacles");return i.castShadow=!1,i}function t1(n){const t=new Dn;t.name="Coronet",t.position.set(0,.196,.009),t.rotation.set(-.035,.04,-.089),t.scale.setScalar(.001),n.add(t);const e=new Xi,i=new Xi,s=183;function r(l,h,f){return vi(Qt(l)*f,h,pe(l)*f)}function o(l,h,f,u){e.add(new pr(f,f,h-l,56,1,!0).translate(0,(l+h)/2,0),u)}function a(l,h,f,u){e.add(new zi(h,f,7,56).rotateX(xi/2).translate(0,l,0),u)}o(0,48,s,Kg),o(10,36,s+1,11817257),a(1,s,7.5,Di),a(8,s+4,3.4,Wn),a(39,s,8,Jg),a(43,s+3,3.7,Wn);for(let l=0;l<48;l++){const h=Ce*l/48,f=r(h,23,s+4);e.ball(...f.toArray(),6,6,6,l%3===0?Di:Wn,0,6)}const c=8;for(let l=0;l<c;l++){const h=l*Ce/c,f=xi/c,u=l===0?193:l%2===0?149:127,m=l===0?105:l%2===0?94:85,g=l===0?36:22,_=(T,S)=>{const w=(2*T-1)*f,v=43+S*((u-43)*Cn(1-Os(2*T-1),2)+12);return r(h+w,v,s+(v-43)*.165)};e.grid(16,3,_,(T,S)=>ge(14447649).lerp(ge(16762450),.28+.48*S+.22*Qt(Ce*T)));const p=[];for(let T=0;T<=16;T++)p.push(_(T/16,1).toArray());e.path(p,6.3,Di,24,7),e.ball(..._(.5,1).toArray(),12,12,12,Wn);const d=r(h,m,s+15),x=new zi(g+6,6.8,7,20);x.scale(1,1.31,1).rotateX(.15).rotateY(h).translate(...d.toArray()),e.add(x,Di);const M=new zi(g+1,2.5,5,20);M.scale(1,1.31,1).rotateX(.15).rotateY(h).translate(...r(h,m,s+20).toArray()),e.add(M,Wn),i.add(new gi(g,10,7).scale(1,1.29,.65).rotateX(.15).rotateY(h).translate(...r(h,m,s+18).toArray()),(T,S,w)=>ge(8717859).lerp(ge(16717882),me(.5+(S-m)/g)));const E=r(h-.07,m+g*.6,s+18+g*.58);e.ball(...E.toArray(),4,6,4,16776934,0,6);const P=r(h+f,63,s+2);e.ball(...P.toArray(),9,12,9,Wn,0,7)}return e.build(t,"Filigree",new _i({vertexColors:!0,side:Ze,roughness:.39,metalness:.18})),i.build(t,"Rubies",new _i({vertexColors:!0,flatShading:!0,roughness:.23,metalness:.05})),t}function e1(n=!1){const t=new Dn;t.name=n?"Regent":"Suitor";const e=new Dn;e.scale.setScalar(.001),t.add(e);const i=Zg(e,n),s=jg(n,e),{outer:r,rings:o}=$g(n,e),a=r.geometry.attributes.color,c=ge(16733256),l=n?a.array.slice():null;let h=0;const f=n?Qg(e):null,u=n?t1(t):null;let m=-1;const g={blink:0,shock:0,smug:0,shy:0,laugh:0,happy:0,sad:0,cold:0,look:0,wink:0,talk:0,pout:0};function _(p,d="idle",x=!1,M=1,E={}){const P=m<0?1:me(p-m);m=p;const{stride:T=0,pace:S=0,run:w=0}=E,v=p+(n?.813:0),y=1-wh(-P*13),R=(...N)=>N.includes(d)?me(M):0,L=(N,W)=>{g[N]=Ts(g[N],W,y)},B=R("laugh");L("shock",R("shock")),L("shy",R("shy","love")),L("smug",Xe(R("smug","pose","collar"),n?0:.58*R("idle"))),L("sad",R("sad","bow")),L("laugh",B),L("cold",R("cold","glasses")),L("happy",Xe(.65*R("grin","love","laugh","wave"),.24*R("pose"))),L("wink",R("pose","wave")*me(.12+2*Qt(v*4))),L("pout",n?0:R("pose","collar")),g.blink=me((.092-Os(v%3.95-2.17))/.068),g.look=Math.round((n?-6:9)*(.58+.42*Math.tanh(Qt(v*1.67)*7))+7*g.smug-7*g.shy);const U=Math.floor(v*24)/24;g.talk=x?Math.round((.55+.26*Qt(24*U)+.19*Qt(38*U))*8)/8:0,i(g);const I=Qt(T)*S*(1+.5*w);if(s.rotation.set(.011*Qt(2*v)+.029*I,0,.011*I),n){const N=me(g.shy+.44*g.happy+.3*g.shock),W=Math.round(N*20);if(h!==W){h=W;const k=r.geometry.attributes.position;for(let V=0;V<k.count;V++){const J=W*.047*me((Os(k.getX(V))-200)/182);a.setXYZ(V,Ts(l[3*V],c.r,J),Ts(l[3*V+1],c.g,J),Ts(l[3*V+2],c.b,J))}a.needsUpdate=!0}r.scale.y=1+.038*Qt(v*4)+.2*g.shock-.08*g.shy,o.forEach((k,V)=>{k.position.y=k.userData.anchorY*r.scale.y,k.rotation.x=.09*Qt(v*4+V)+.34*I,k.rotation.z=.05*Qt(v*3+V)+.11*I}),f.position.y=R("glasses")*(8+6*Qt(5*v))}}return _(0),{root:t,update:_,crown:u}}const{sin:Vt,cos:$t,PI:_n,abs:Na,max:fi,min:ro,sqrt:n1}=Math,_o=2*_n,Mn=(n=0,t=0,e=0)=>new O(n,t,e),Ii=n=>Mn(...n),xn=n=>ro(1,fi(0,n)),He=(n,t,e)=>n+(t-n)*e,wl=(n,t)=>Math.sign(n)*Math.pow(Na(n),t),va=Mn(0,-1,0),Ne=[-1,1],Ye=2105400,ri=2437202,Gi=5399942,ws=16774101,di=16776184,xa=13488875,sn=14228802,Ni=16731995,dn=10097972,Js=6428212,ni=3810112,ur=5780290,Kt=16759380,nn=16770450,Rn=11296562,i1=15141955,s1=new _i({vertexColors:!0,roughness:.73,metalness:.03,side:Ze});function je(n,t,e=0,i=0,s=0){const r=new Dn;return r.position.set(e,i,s),r.name=t,n.add(r),r}class rn{constructor(){this.p=[],this.c=[],this.i=[]}vertex(t,e,i=1){const s=new zt(e);this.p.push(...t),this.c.push(s.r*i,s.g*i,s.b*i)}grid(t,e,i,s,r){const o=this.p.length/3,a=i?t:t+1;for(let c=0;c<=e;c++)for(let l=0;l<a;l++){const h=o+c*a+l,f=o+c*a+(l+1)%a,[u,m,g,_=1]=s(l/t,c/e,c);this.vertex([u,m,g],typeof r=="function"?r(l/t,c/e,c):r,_),c<e&&l<t&&this.i.push(h,f,h+a,f,f+a,h+a)}return this}loft(t,e,i=20,s,r=1){return this.grid(i,e.length-1,!0,(o,a,c)=>{const[l,h,f=h,u=0,m=0,g=1]=e[c],_=o*_o,p=[m+h*wl(Vt(_),r),l,u+f*wl($t(_),r),g];return s?s(p,_,a,c):p},t)}add(t,e,i,s=[1,1,1],r=[0,0,0]){const o=t.attributes.position,a=this.p.length/3,c=new re().compose(Ii(i),new Ji().setFromEuler(new ke(...r)),Ii(s)),l=Mn();for(let f=0;f<o.count;f++)this.vertex(l.fromBufferAttribute(o,f).applyMatrix4(c).toArray(),e);const h=t.index?.count??o.count;for(let f=0;f<h;f++)this.i.push(a+(t.index?t.index.getX(f):f));return t.dispose(),this}ball(t,e,i,s,r=12){return this.add(new gi(1,r,Math.max(5,r>>1)),t,e,i,s)}box(t,e,i,s=.005,r){return this.add(new Wg(...i,1,s),t,e,[1,1,1],r)}line(t,e,...i){const s=new fo(i.map(Ii));return this.add(new mr(s,i.length===2?1:i.length*2,e,5,!1),t,[0,0,0])}band(t,e,i=.004){return this.grid(4,e.length-1,!1,(s,r,o)=>{const[a,c,l,h,f,u]=e[o],m=Vt(_n*s);return[He(a,h,s),He(c,f,s),He(l,u,s)+m*i,.78+m*.22]},t)}jewel(t,e,i=i1){const[s,r,o]=t;return this.ball(Rn,[s,r,o],[1.18*e,1.35*e,.48*e]),this.ball(nn,[s,r,o+.14*e],[1.08*e,1.25*e,.54*e]),this.ball(i,[s,r,o+.38*e],[.88*e,1.06*e,.57*e]),this.ball(di,[s-.3*e,r+.42*e,o+.86*e],[.22*e,.29*e,.09*e],void 0,8),this}finish(t,e="Costume"){const i=new _e;i.setAttribute("position",new Xt(this.p,3)),i.setAttribute("color",new Xt(this.c,3)),i.setIndex(this.i),i.computeVertexNormals();const s=new Re(i,s1);return s.castShadow=!0,s.name=e,t.add(s),s}}function r1(n){n.box(Ye,[0,1.165,-.205],[.39,.475,.195],.071),n.box(ri,[0,1.19,-.268],[.37,.398,.11],.055),n.box(Ye,[0,1.073,-.319],[.331,.198,.085],.035),n.box(3030108,[0,1.068,-.338],[.315,.16,.062],.029),n.line(Ye,.019,[-.087,1.374,-.192],[-.063,1.442,-.184],[.061,1.442,-.184],[.087,1.374,-.192]),n.line(Gi,.004,[-.152,.956,-.303],[-.178,1.213,-.301],[-.147,1.355,-.3],[0,1.378,-.3],[.147,1.355,-.3],[.178,1.213,-.301],[.152,.956,-.303]),n.line(Kt,.003,[-.14,1.128,-.364],[.142,1.128,-.364]),n.box(Kt,[.104,1.105,-.376],[.015,.053,.009],.004,[0,0,-.2]),n.box(13735001,[0,1.261,-.324],[.15,.101,.012],.009),n.box(ws,[0,1.261,-.33],[.14,.091,.012],.006);for(const t of Ne)n.line(Rn,.003,[.065*t,1.298,-.337],[0,1.253,-.338]),n.ball(sn,[.011*t,1.25,-.34],[.014,.024,.005],[0,0,-t*.62]),n.box(Ye,[.189*t,1.06,-.2],[.052,.17,.142],.024),n.box(Gi,[.192*t,1.114,-.2],[.053,.018,.146],.006),n.box(Ni,[.117*t,1.019,-.368],[.04,.017,.005],.002)}function o1(n,t){const e=new rn;e.loft(t,[[1.365,.106,.092],[1.443,.087,.083],[1.555,.086,.084],[1.63,.098,.097]]),e.loft(ri,[[.792,.023,.038],[.831,.117,.089],[.86,.176,.116],[.9,.197,.131],[.94,.197,.138],[.98,.186,.125]],28,void 0,.75),e.loft(Ye,[[.936,.195,.14],[.94,.199,.144],[.98,.192,.138],[.984,.187,.132]],28,void 0,.74),e.line(Ye,.0028,[.025,.936,.139],[.025,.897,.131],[.024,.861,.117],[.004,.835,.096]),e.box(Gi,[0,.959,.145],[.091,.052,.012],.005),e.box(Ye,[0,.959,.152],[.071,.037,.01],.003),e.box(12895964,[.025,.959,.158],[.035,.008,.006],.002);for(const r of Ne)e.box(ri,[r*.116,.957,.125],[.023,.069,.019],.004,[0,r*.42,0]),e.line(Ye,.004,[r*.126,.932,.112],[r*.176,.889,.082],[r*.192,.873,.045]);e.loft(di,[[.94,.165,.11],[.98,.181,.122],[.989,.182,.125],[1.015,.194,.134],[1.052,.183,.123],[1.124,.182,.125],[1.224,.213,.15],[1.31,.235,.148],[1.373,.245,.125],[1.408,.21,.105],[1.435,.119,.089],[1.451,.084,.076]],36,([r,o,a],c,l)=>{const f=(.005*Vt(9*c+l*1.2)+.003*Vt(14*c-l*2))*(1-l*.9);return[r+f*Vt(c),o+.008*$t(4*c+l*3)*(1-l),a+f*$t(c),.98+f*15]},.92),e.line(xa,.003,[0,.984,.128],[0,1.017,.138],[0,1.106,.13],[0,1.237,.154],[0,1.36,.135]);for(const[r,o]of[[1.012,.136],[1.092,.128],[1.18,.145],[1.27,.154]])e.ball(7569066,[0,r,o+.004],[.009,.009,.004]),e.ball(di,[0,r,o+.007],[.006,.006,.003]);r1(e);for(const r of Ne){const o=[[.182,.958,-.136],[.205,1.008,-.036],[.207,1.065,.05],[.175,1.118,.106],[.147,1.2,.145],[.15,1.301,.143],[.163,1.38,.107],[.165,1.425,.043],[.16,1.429,-.022],[.16,1.401,-.087],[.16,1.329,-.194]],a=o.map(([l,h,f],u)=>[(l-.033)*r,h,f-.014,(l+.033)*r,h,f-.014]),c=o.map(([l,h,f])=>[(l-.033)*r,h,f,(l+.033)*r,h,f]);e.band(Ye,a),e.band(Ye,c,.009);for(const l of Ne)e.line(l===r?Gi:ri,.004,...o.map(([h,f,u])=>[h*r+l*.028,f,u+.003]));e.box(9605797,[.152*r,1.191,.154],[.076,.045,.014],.005,[.22,r*.16,r*.14]),e.box(Ye,[.152*r,1.191,.161],[.056,.025,.012],.003,[.22,r*.16,r*.14]),e.box(Ni,[.151*r,1.16,.149],[.042,.01,.009],.003,[.22,r*.16,r*.14]),e.band(xa,[[r*.105,1.319,.153,r*.11,1.319,.154],[r*.03,1.375,.151,r*.142,1.397,.132],[r*.063,1.475,.07,r*.125,1.431,.066]]),e.band(di,[[r*.104,1.323,.156,r*.107,1.323,.157],[r*.025,1.379,.155,r*.14,1.399,.137],[r*.056,1.47,.081,r*.12,1.435,.074]],.009),e.band(sn,[[0,1.343,.165,r*.012,1.391,.164],[r*.069,1.372,.163,r*.067,1.411,.156],[r*.129,1.394,.143,r*.121,1.432,.117],[r*.141,1.424,.057,r*.126,1.446,.039],[r*.095,1.419,-.074,r*.089,1.456,-.069],[0,1.418,-.098,0,1.446,-.109]],.008),e.line(Ni,.003,[.016*r,1.38,.173],[.084*r,1.397,.166],[.121*r,1.416,.137])}e.ball(dn,[0,1.361,.159],[.049,.049,.036]),e.box(sn,[0,1.364,.181],[.077,.069,.055],.016,[.03,-.1,-.12]),e.line(Ni,.004,[-.033,1.374,.201],[0,1.387,.208],[.034,1.379,.199]),e.finish(n,"Oxford shirt and leather satchel");const i=je(n,"Neckerchief",0,1.345,.174),s=new rn;return s.band(sn,[[.035,-.342,0,.036,-.342,0],[.006,-.262,.009,.074,-.273,.008],[-.02,-.18,.011,.067,-.179,.01],[-.031,-.099,.013,.042,-.096,.01],[-.023,-.021,.012,.027,-.021,.009],[-.022,.01,.008,.023,.01,.008]],.015),s.line(Ni,.003,[.006,-.004,.031],[.014,-.102,.027],[.039,-.196,.023],[.036,-.277,.016]),s.band(dn,[[-.07,-.227,-.006,-.069,-.226,-.007],[-.082,-.139,-.004,-.034,-.149,-.007],[-.065,-.071,.001,-.006,-.071,.002],[-.029,.012,.002,.021,.005,.002]],.008),s.finish(i,"Twin silk tails"),i}function a1(n,t){const e=new rn;e.loft(t,[[1.245,.102,.086],[1.358,.078,.074],[1.539,.095,.088]]),e.loft(ni,[[.842,.185,.116],[.908,.178,.123],[.974,.157,.113],[1.042,.147,.109],[1.117,.161,.122,.006],[1.182,.193,.147,.012],[1.227,.196,.154,.009],[1.272,.202,.128],[1.312,.18,.105],[1.342,.114,.083],[1.363,.082,.078]],28,([_,p,d],x)=>[_,p,d,.84+.14*$t(10*x)]),e.band(6764366,[[0,.906,.132,0,.906,.132],[-.071,1.035,.115,.071,1.035,.115],[-.109,1.181,.149,.109,1.181,.149],[-.117,1.22,.161,.117,1.22,.161],[-.069,1.273,.131,.069,1.273,.131]],.016);for(const _ of Ne)e.line(Kt,.006,[0,.932,.128],[.068*_,1.027,.12],[.1*_,1.151,.144],[.12*_,1.226,.152],[.086*_,1.274,.138]),e.line(Rn,.004,[.061*_,.964,.116],[.106*_,1.064,.09],[.144*_,1.159,.111],[.17*_,1.228,.091]),e.line(nn,.006,[0,1.092,.139],[.044*_,1.156,.164],[.134*_,1.202,.151],[.155*_,1.239,.137]),e.line(Kt,.004,[0,1.055,.138],[.049*_,1.128,.15],[.075*_,1.153,.153]),e.line(nn,.003,[0,1.147,.164],[.022*_,1.187,.178],[0,1.222,.18]);e.loft(ur,[[.911,.174,.128],[.923,.182,.135],[.99,.167,.124],[.997,.163,.121]],24);for(const[_,p,d]of[[.924,.181,.135],[.985,.169,.126]])e.loft(Kt,[[_-.005,p,d],[_,p+.003,d+.003],[_+.005,p,d]]);e.box(Rn,[0,.952,.136],[.106,.106,.017],.007,[0,0,_n/4]),e.box(Kt,[0,.952,.148],[.09,.09,.012],.005,[0,0,_n/4]),e.box(Js,[0,.952,.158],[.067,.067,.012],.004,[0,0,_n/4]),e.jewel([0,.952,.169],.027),e.jewel([0,1.181,.177],.014,7984590),e.loft((_,p)=>p<.3?dn:sn,[[1.265,.23,.156,.02],[1.273,.26,.168,.018],[1.294,.268,.173,.016],[1.319,.245,.159,.008],[1.337,.213,.143],[1.33,.201,.133],[1.356,.196,.136,-.01],[1.377,.171,.121,-.017],[1.398,.126,.105,-.022],[1.395,.087,.088,-.018],[1.339,.075,.073]],36,([_,p,d],x,M)=>{const E=fi(0,$t(x)),P=Vt(6*x+M*2);return[_,p-.078*E**3*(1-M**1.75)+.018*Vt(x*2)*M+.008*P,d+.005*P,.91+.13*P]});for(const _ of Ne){const p=[[0,1.192,.176],[.086*_,1.207,.171],[.168*_,1.243,.143],[.23*_,1.262,.092],[.251*_,1.265,.012],[.222*_,1.271,-.079]];e.line(Kt,.007,...p),e.line(Ni,.004,[0,1.222,.191],[.12*_,1.248,.166],[.209*_,1.285,.124],[.256*_,1.299,.047]);for(let d=0;d<5;d++){const x=d/4;e.ball(nn,[_*(.052+.12*x),1.186+x*x*.048,.178-.037*x*x],[.007,.007,.006],void 0,8)}e.ball(Rn,[_*.177,1.26,.141],[.031,.036,.015]),e.ball(Kt,[_*.177,1.26,.15],[.027,.03,.014]),e.ball(Js,[_*.177,1.26,.161],[.02,.022,.008]);for(const d of Ne)e.ball(nn,[_*.177,1.26,.169],[.005,.019,.003],[0,0,d*.73],8)}for(const _ of Ne)for(let p=0;p<3;p++)e.ball(p===0?nn:Kt,[_*(.051-.006*p),1.229-.019*p,.196],[.012,.042-p*.006,.009],[0,0,-_*(.92+p*.31)],10);e.jewel([0,1.212,.197],.039),e.ball(ws,[0,1.146,.203],[.009,.016,.008]),e.band(dn,[[-.168,1.264,.123,-.16,1.272,.131],[-.124,1.25,.154,-.132,1.286,.154],[-.06,1.239,.183,-.057,1.294,.162],[.015,1.243,.187,.026,1.308,.153],[.096,1.274,.164,.117,1.326,.133],[.164,1.299,.125,.179,1.333,.105],[.209,1.314,.084,.215,1.325,.078]],.013),e.line(Ni,.004,[-.14,1.28,.151],[-.074,1.289,.169],[0,1.302,.163],[.113,1.322,.138],[.177,1.33,.111]),e.finish(n,"Mantle, embroidered doublet and brooch");const i=je(n,"Pleated overskirt",0,.928,0),s=new rn,r=([_,p,d],x,M)=>{const E=.72*$t(10*x)+.28*$t(20*x),P=(1-M*.91)*E,T=1-.14*xn((M-.84)/.16);return[_*(1+.082*P)*T,p-.022*$t(10*x)*(1-M*.96)-.038*(1-$t(x))*(1-M),d*(1+.083*P)*T,1+.31*P]},o=[[-.421,.315,.309],[-.409,.324,.316],[-.382,.316,.305],[-.368,.329,.315],[-.353,.334,.318],[-.346,.335,.319],[-.335,.332,.316],[-.324,.326,.311],[-.299,.317,.296],[-.29,.314,.294],[-.18,.266,.242],[-.07,.209,.167],[-.01,.182,.135],[.022,.168,.117]],a=[ws,ws,ws,dn,Kt,nn,ni,ni,Rn,ur,ni,ni,Js,Js];s.loft((_,p,d)=>a[d],o,80,r);for(const[_,p,d]of[[.009,Kt,.005],[0,dn,.013]])s.band(p,[[0,-.356-_,.363+d,0,-.356-_,.363+d],[-.084-_,-.257,.299+d,.084+_,-.257,.299+d],[-.064-_,-.107,.198+d,.064+_,-.107,.198+d],[-.048-_,0,.14+d,.048+_,0,.14+d]],.018);for(const _ of Ne){s.line(Kt,.005,[0,-.306,.36],[_*.037,-.249,.33],[0,-.166,.273]),s.line(nn,.003,[0,-.268,.346],[_*.015,-.24,.327],[0,-.21,.31]);for(let p=0;p<2;p++){const d=_*(p+1)*_o/10,x=([M,E,P])=>[E*Vt(d),M,P*$t(d)];s.line(Kt,.004,x([-.007,.184,.142]),x([-.125,.254,.212]),x([-.253,.322,.307]),x([-.346,.357,.34])),s.ball(Kt,x([-.303,.35,.33]),[.012,.023,.01],void 0,8)}}const c=s.finish(i,"Layered brocade"),l=c.geometry;l.morphTargetsRelative=!0,l.morphAttributes.position=Ne.map(_=>{const p=l.attributes.position,d=p.clone();for(let x=0;x<p.count;x++){const M=p.getX(x),E=p.getY(x),P=p.getZ(x),T=xn(1.25-3.8*Na(M-.106*_))*xn((P+.01)/.134),S=xn((-E-.034)/.223)*T;d.setXYZ(x,_*.015*S,.042*S,.214*S)}return d}),c.updateMorphTargets();const h=je(n,"Windblown cloak",0,1.29,-.008),f=new rn,u=(_,p)=>{const d=2*_-1,x=d*(1.48-.39*p),M=.017*$t(d*6*_n)+.008*$t(d*11*_n),E=.249+.234*p+M,P=.156+.29*p+M;return[Vt(x)*E,.026-p*(1.063-.211*d*d+.029*$t(d*5*_n)),-$t(x)*P-.106*p,.93+M*8]},m=[0,.043,.181,.37,.53,.71,.87,.89,.913,.926,.957,.974,.988,1];f.grid(48,m.length-1,!1,(_,p,d)=>u(_,m[d]),(_,p,d)=>[dn,sn,sn,sn,sn,sn,dn,Kt,dn,dn,dn,Kt,nn,dn][d]);for(const _ of Ne){const p=m.map(d=>u((_+1)/2,d).slice(0,3));f.line(Kt,.009,...p);for(let d=1;d<=3;d++){const x=u(.5+_*d/8,.844);f.ball(Kt,x.slice(0,3),[.014,.029,.014],void 0,8)}}function g(_,p,d){const x=d.map(([M,E])=>{const[P,T,S]=u(.5+M,E);return[P,T,S-.014]});f.line(_,p,...x)}for(const _ of Ne){g(Kt,.004,[[0,.41],[_*.053,.429],[_*.098,.409],[_*.128,.323],[_*.135,.264],[_*.069,.31],[0,.233]]),g(nn,.003,[[0,.379],[_*.035,.354],[0,.302]]),g(Kt,.004,[[0,.445],[_*.057,.46],[_*.094,.439]]);const[p,d,x]=u(.5+_*.135,.264);f.ball(nn,[p,d,x-.015],[.013,.013,.01],void 0,8)}return f.finish(h),{skirt:i,cape:h,skirtMesh:c}}function c1(n,t,e){const i=t?.849:.89,s=t?[.381,.379]:[.403,.398],r=je(n,"Thigh"),o=je(n,"Shin"),a=je(n,"Foot"),[c,l]=s,h=new rn,f=new rn,u=new rn;if(h.loft(t?3482688:ri,[[-c-.054,.004,.006],[-c-.043,.052,.057],[-c,.076,.081],[-c+.027,.079,.083],[-c+.05,.073,.082],[-c+.117,.085,.093],[-.13,.093,.103],[-.084,.096,.103],[-.038,.09,.093],[.002,.083,.082],[.029,.062,.059],[.045,.004,.006]],20,([g,_,p],d,x)=>[g,_+.006*$t(3*d)*Vt(8*x),p,.8+.12*$t(d)]),t||h.line(Gi,.0025,[e*.095,-.085,0],[e*.093,-.145,0],[e*.081,-.313,0],[e*.076,-c,0]),h.finish(r),t){f.loft(ur,[[-l-.033,.048,.062],[-l,.056,.068],[-l+.052,.052,.06],[-.259,.06,.068,-.005],[-.184,.071,.084,-.011],[-.132,.078,.087,-.007],[-.049,.071,.076],[.012,.072,.081],[.032,.057,.063],[.04,.015,.017]]),f.loft(Js,[[-.106,.076,.086],[-.077,.087,.09],[-.049,.088,.091]]),f.loft(Kt,[[-.058,.088,.093],[-.043,.092,.095],[-.036,.089,.093]]),f.loft(Rn,[[-.111,.075,.088],[-.102,.079,.091]]);for(const g of Ne)f.line(Kt,.004,[g*.055,-.072,.07],[g*.036,-.141,.071],[g*.023,-.239,.062],[g*.021,-.321,.058]),f.line(Rn,.004,[g*.063,-.129,.049],[g*.054,-.223,.045],[g*.03,-.29,.048]);f.jewel([0,-.083,.093],.019),f.loft(Kt,[[-l+.023,.059,.071],[-l+.038,.058,.07]])}else f.loft(ri,[[-l+.003,.065,.079],[-l+.018,.076,.086],[-l+.033,.077,.086],[-l+.053,.069,.078],[-l+.071,.071,.083],[-l+.093,.068,.077],[-.188,.072,.086,-.007],[-.133,.077,.089,-.012],[-.06,.077,.082,-.004],[-.032,.08,.086],[.004,.076,.082],[.028,.066,.069],[.041,.022,.024]],20,([g,_,p],d,x)=>[g,_+.004*Vt(4*d)*$t(x*13),p,.92+.09*$t(8*d)]),f.loft(Ye,[[-l-.002,.071,.082],[-l+.006,.077,.086],[-l+.023,.078,.087]]),f.line(Gi,.0025,[e*.076,0,0],[e*.077,-.12,-.008],[e*.072,-.22,-.005],[e*.07,-.38,0]);f.finish(o);const m=(g,_)=>[g[0]*(1+.13*$t(_)),g[1],g[2],g[3]];u.loft(Ye,[[-.1,0,0,.052],[-.1,.064,.137,.052],[-.098,.074,.143,.052],[-.086,.076,.146,.052],[-.078,.074,.141,.052]],24,m,.73);for(let g=0;g<5;g++){const _=-.045+g*.048,p=.036+.009*Vt(g*_n/4);u.line(t?Rn:Gi,.003,[-p,-.101,_],[0,-.101,_+.013],[p,-.101,_])}if(u.loft(t?Rn:di,[[-.089,.075,.144,.052],[-.084,.078,.147,.052],[-.063,.078,.146,.052],[-.056,.073,.142,.052]],24,m,.77),u.loft(t?ni:di,[[-.067,.074,.143,.052],[-.05,.075,.141,.05],[-.029,.072,.131,.046],[-.016,.069,.117,.036],[-.005,.064,.09,.012],[.025,.064,.075,-.006],[.035,.06,.069,-.007],[.036,.046,.058,-.01]],24,m,.84),u.loft(t?Kt:ri,[[.006,.066,.086,.001],[.025,.067,.085,-.005],[.037,.066,.082,-.005],[.038,.033,.038,-.005]],20),u.line(t?Kt:sn,.005,[-.068,-.036,.111],[-.043,-.023,.137],[0,-.018,.146],[.043,-.023,.137],[.068,-.036,.111]),t)u.jewel([0,-.015,.122],.013),u.ball(Kt,[0,-.057,.184],[.048,.012,.009]);else{for(let g=0;g<3;g++)u.line(ri,.004,[-.039,.006-.008*g,.068+.022*g],[0,.012-.008*g,.074+.022*g],[.039,.006-.008*g,.068+.022*g]);u.line(sn,.008,[.064*e,-.039,-.046],[.076*e,-.043,.039],[.078*e,-.024,.073]),u.box(sn,[0,.019,-.081],[.029,.055,.014],.004)}return u.finish(a),{s:e,thigh:r,shin:o,foot:a,a:c,b:l,hipY:i}}function l1(n,t,e,i){const s=Mn(e*(t?.212:.229),t?1.267:1.352,0),r=je(n,"Upper arm"),o=je(n,"Forearm"),a=je(n,"Palm"),c=je(a,"Fingers",0,-.079,.012),l=je(a,"Index",0,-.079,.012),h=new rn,f=t?.281:.306,u=t?.257:.266,m=new rn,g=new rn,_=new rn,p=new rn,d=t?ni:i;if(m.loft(d,[[-f-.045,.007,.008],[-f-.034,.039,.044],[-f,.056,.06],[-f+.05,.06,.064],[-.139,.068,.077],[-.09,.07,.079],[0,.064,.063],[.019,.015,.018]],16),t){m.ball(ni,[0,.005,0],[.084,.09,.095]),m.loft(5518147,[[-.168,.078,.085],[-.161,.084,.09],[-.096,.078,.087],[-.046,.084,.091],[0,.075,.078],[.039,.032,.036]],20),m.loft(Kt,[[-.171,.079,.086],[-.166,.085,.091],[-.155,.085,.091]]);const x=([M,E,P],T,S)=>[M+.008*e,E-.032*fi(0,e*Vt(T))*(1-S),P,.91+.18*$t(8*T)];m.loft(ur,[[-.093,.101,.119],[-.08,.105,.12],[-.048,.104,.119],[.016,.094,.11],[.052,.068,.079],[.067,.037,.055],[.075,0,0]],24,x),m.loft(Kt,[[-.097,.104,.12],[-.09,.107,.121],[-.081,.106,.12]],24,(M,E)=>x(M,E,0)),m.line(nn,.005,[e*.032,-.091,.118],[e*.069,-.048,.098],[e*.087,.003,.063],[e*.053,.051,.033]),m.ball(Kt,[e*.101,-.045,.051],[.013,.023,.014]),m.loft(Rn,[[-f+.023,.061,.065],[-f+.037,.061,.066]])}else m.loft(di,[[-.223,.068,.076],[-.219,.083,.098],[-.197,.089,.099],[-.169,.085,.095],[-.126,.092,.101],[-.053,.095,.105],[.002,.089,.099],[.04,.076,.079],[.055,.057,.06],[.062,.032,.043],[.065,.005,.005]],22,([x,M,E],P,T)=>[x,M-.012*Vt(P)*e+.005*Vt(5*P+T*2),E,.9+.075*$t(6*P+T)]),m.loft(xa,[[-.229,.081,.093],[-.226,.087,.099],[-.194,.09,.101]],20,([x,M,E],P)=>[x,M-.012*Vt(P)*e,E]),m.loft(di,[[-.221,.088,.1],[-.2,.091,.102]],20,([x,M,E],P)=>[x,M-.012*Vt(P)*e,E]),e>0&&(m.ball(2717825,[e*.067,-.125,.074],[.038,.044,.016],[0,.68,0]),m.ball(7720893,[e*.072,-.125,.079],[.031,.037,.014],[0,.68,0]),m.ball(ws,[e*.079,-.125,.088],[.019,.025,.008],[0,.68,.55]));if(m.finish(r),g.loft(d,[[-u-.014,.03,.037],[-u,.034,.041],[-u+.039,.037,.044],[-.162,.044,.049],[-.092,.054,.061],[-.043,.059,.063],[.003,.056,.058],[.028,.041,.044],[.037,.007,.009]],16,x=>t&&x[1]<-u+.016?[x[0]*.8,x[1]+.023,x[2]*.8]:x),t){g.loft(ur,[[-u,.015,.019],[-u,.044,.047],[-u+.015,.047,.053],[-.151,.052,.06],[-.075,.065,.071],[-.066,.069,.074]]);for(const[x,M,E]of[[-u+.012,.047,.054],[-u+.042,.047,.054],[-.077,.068,.074]])g.loft(Kt,[[x-.008,M,E],[x,M+.003,E+.003],[x+.008,M,E]],16);for(const x of Ne)g.line(Kt,.003,[e*.05,-.183,0],[e*.056,-.14,.026*x],[e*.064,-.094,0]);g.ball(nn,[e*.055,-.136,0],[.007,.022,.015])}else e===1&&(g.loft(Ye,[[-u+.011,.038,.046],[-u+.044,.042,.049]],16),g.box(Kt,[.041,-u+.027,0],[.016,.044,.047],.006),g.box(1586499,[.051,-u+.027,0],[.01,.035,.039],.004),g.line(8579800,.002,[.058,-u+.035,-.007],[.058,-u+.025,.01]));g.finish(o),_.loft(i,[[-.092,.016,.037],[-.077,.023,.046],[-.049,.029,.048],[-.029,.03,.043],[-.006,.032,.039],[.016,.033,.038],[.019,.019,.026]],14),_.ball(i,[-e*.017,-.054,.044],[.017,.038,.017],[-.51,0,-e*.39]),_.ball(i,[-e*.034,-.078,.057],[.014,.024,.014],[-.18,0,-e*.62]);for(let x=0;x<4;x++){const M=[.078,.085,.078,.064][x],E=.0117-5e-4*x,P=.021-x*.021;(x===0?h:p).loft(i,[[-M,.002,.002,P-.001,-e*.016],[-M+.006,E*.79,E*.79,P,-e*.015],[-M*.56,E*.92,E*.92,P,-e*.006],[-.011,E,E,P-.001,0],[.01,E,E,P-.002,0]],9)}return _.finish(a),p.finish(c),h.finish(l),{s:e,shoulder:s,upper:r,lower:o,hand:a,fingers:c,pointer:l,a:f,b:u}}function Ah(n,t,e,i,s,r,o){const a=i.clone().sub(e),c=fi(1e-4,a.length());a.multiplyScalar(1/c);const l=ro(r+o-1e-4,fi(Na(r-o)+1e-4,c)),h=(r*r-o*o+l*l)/(2*l),f=n1(fi(0,r*r-h*h)),u=a.clone().multiplyScalar(h).addScaledVector(s.addScaledVector(a,-s.dot(a)).normalize(),f);i.copy(e).addScaledVector(a,l),n.position.copy(e),t.position.copy(e).add(u),n.quaternion.setFromUnitVectors(va,u.normalize()),t.quaternion.setFromUnitVectors(va,i.clone().sub(t.position).normalize())}function h1(n,t,e,i,s,r,o,a,c,l){const{s:h,thigh:f,shin:u,foot:m,a:g,b:_}=n,p=(t/_o+(h>0?.5:0)+.75+.5*c)%1,d=xn((p-c)/(1-c)),x=d>0?-$t(_n*d):1-2*p/c,M=Vt(_n*d),E=e*(.084+.115*i)*M**1.5,P=Mn(h*(s?.091:.102)+r,o,.033*x*e),T=(s?.111:.136)+.036*a,S=e*((.147+.056*i)*(-x)**3+(.266+.22*i)*M*(1-x)),w=.1*$t(S)+(S>0?.182:-.079)*Vt(S),v=Mn(h*He(T,.104,e),w+E,.005+h*(.036+.044*a)*(1-e)+x*l*e);Ah(f,u,P,v,Mn(.093*h,0,1),g,_),m.position.copy(v),m.rotation.set(S,h*He(.095+a*.25,.042,e),0)}function u1(n,t,e,i,s,r,o,a,c,l,h,f){const{s:u,shoulder:m,upper:g,lower:_,hand:p,fingers:d,pointer:x,a:M,b:E}=n,P=m.y,T=u<0,S=o*u*$t(r-.17),w=Vt(9*s),v=Vt(2.3*s+u),y=.46*S+.018*v+.032,R=Mn(u*((t?.299:.306)+.014*v),P-(M+E-.028)*$t(y)+a*(.13+.086*S),.046+(M+E)*Vt(y)+a*.131),L=Mn(.01*u,-1,.13+y+a*.94),B=Mn(.33*u,-.27,-1);let U=.15+a*.29,I=0;function N(z,et,X,j=[.9*u,-1,.42],it=.1,gt=0){z<.001||(R.lerp(Ii(et),z),L.lerp(Ii(X),z),B.lerp(Ii(j),z),U=He(U,it,z),I=He(I,gt,z))}function W(z,et,X,j,it,gt=0){if(z<.001)return;const lt=Mn(et,i-e.position.y+X,j).applyQuaternion(e.quaternion).add(e.position),xt=Ii(it).normalize();N(z,lt.addScaledVector(xt,-.151).toArray(),it,[.95*u,-1,.7],.08,gt)}function k(z){N(z,[.229*u,P-.342,.082],[-.55*u,-.73,.18],[u,.05,-.91],.25,-.19*u)}T?(k(c.smug*.99+(t?c.glasses*.72:0)),N(c.pose,[u*.462,P+.019,.456],[-.9,-.23,.72],[u,-.42,-.68],1.16,.74*u),N(c.wave,[u*(.41+.052*w),P+.209,.246],[u*(.23+.47*w),.98,-.08],[u,-1,-.32],.05,u*1.45),N(c.love,[u*.142,P-.148,.221],[.86,.42,-.21],[-1,-1,.04]),N(c.bow,[u*.096,P-.197,.313],[.98,.17,-.19]),t?(N(c.shy,[u*.146,1.033,.229],[.94,.08,-.12]),N(c.laugh,[u*.138,1.044,.209],[.97,-.06,-.16])):(N(c.collar,[u*(.123+.021*Vt(s*8)),1.316+.019*Vt(s*8),.218],[.72,.54,-.42],[-1,-.79,.7],.76),N(c.laugh,[u*.152,1.079,.194],[.92,-.21,-.15]),N(c.shy,[-.252,1.587,-.038],[.29,.59,-.79],[-1,-.56,.16],.36,-.28))):(k(c.pose+.79*c.wave+.32*c.collar),N(c.smug,[u*.283,P-.232,.315],[-.22*u,.71,.64],[1,-1,-.2],.18,-1),N(c.love,[u*.114,P-.221,.243],[-.82,.48,-.24]),t?(W(c.glasses,.01,.006+.011*Vt(s*5),.259,[-.44,.83,-.247],.53),W(c.shy+.9*c.laugh,.022,-.122,.235,[-.77,.56,-.13],.31)):k(.6*c.shy+.75*c.laugh)),N(c.shock,[u*.452,P+.014,.332],[u*.28,.9,.28],[u,-1,-.25],.04,1.34*u),N(c.cold,[u*-.045,P-.214+.051*u,.248],[u*-.94,.14,-.32],[u,-1,.26],.16,-.45*u),N(c.sad,[u*.193,P-.523,.146],[-u*.32,-.94,-.04],[u,-.3,-1],.28);const V=xn(c.grin+l*.29*(1-xn(c.glasses+c.shy+c.love+c.cold+c.shock+c.laugh+c.pose+c.smug+c.collar)))*(1-o);T||N(V,[u*.362,P-.245+.04*w,.364],[u*.51,.28,.74],[u,-1,-.39],.15,-1.2),h&&t===T&&N(f,h.toArray(),[u*.75,-.62,.015],[u*.24,-.3,-1],.9,1.52),Ah(g,_,m,R,B,M,E),p.position.copy(R),p.quaternion.setFromUnitVectors(va,L.normalize()),p.rotateY(I);const J=(t&&!T?c.glasses:0)+(T?c.pose:0);d.rotation.z=-u*He(U,2.19,J),x.rotation.z=-u*He(U,.03,J)}function Al(n=!1){const t=new Dn;t.name=n?"Queen":"Traveler";const e=n?1.64:1.72,i=n?.849:.89,s=n?16757645:16759956,r=je(t,"Torso",0,i,0),o=je(r,"Upper body",0,-i,0),a=je(o,"Neck",0,e-.223,0),c=e1(n);a.add(c.root),c.root.position.y=e-a.position.y;const{skirt:l,cape:h,skirtMesh:f,tie:u}=n?a1(o,s):{tie:o1(o,s)},m=Ne.map(S=>l1(o,n,S,s)),g=Ne.map(S=>c1(t,n,S)),_={smug:0,laugh:0,shy:0,shock:0,cold:0,grin:0,sad:0,love:0,glasses:0,collar:0,pose:0,bow:0,wave:0};let p=0,d=0,x=0,M=0,E=0,P=0;function T(S,w,{speed:v=0,mood:y="idle",talk:R=!1,strength:L=1,look:B=0,handTarget:U=null,handWeight:I=1}={}){const N=1-Math.exp(-ro(w,.12)*12);d=He(d,xn(v/1.54),N),x=He(x,xn((v-2.31)/1.8),N),M=He(M,B,N),E=He(E,R?1:0,N),P=He(P,v,N);const W=.49-.135*x,k=(.254+.16*xn((P-1.54)/2.7))*(n?.89:1),V=ro(13.2,_n*W*fi(1.54,P)/k);p=(p+w*V*(d>.15?1:d/.15))%_o;for(const wt in _)_[wt]=He(_[wt],y===wt?L*(1-.78*d):0,N);const J=S+(n?1.4:0),z=Vt(J*2.35),et=_.laugh*Vt(S*17),X=Vt(J*1.67)*(1-d),j=(n?-.013:.014)*(1-d)+.013*X+.015*d*Vt(p)-.024*_.pose+.016*_.smug,it=(.019+.027*x)*d*$t(p*2),gt=i+.003*z-.022*d-it+.007*et-.036*_.bow-.022*_.shock,lt=.009*z+.018*d+.125*x+.51*_.bow+.095*_.shy+.071*_.sad-.063*_.pose-.084*_.shock-.065*_.smug+.027*et,xt=-.068*d*$t(p)+.018*X+.18*M+.34*_.pose+.18*_.smug-.11*_.collar,Et=(n?-.019:.018)*(1-d)-.02*X+.025*d*Vt(p)+.069*_.pose-.051*_.collar+.029*_.love;r.position.set(j,gt,0),r.rotation.set(lt,xt,Et,"YXZ"),a.rotation.set(-.59*lt+.075*_.shy+.119*_.sad+.08*_.collar+.036*_.glasses-.134*_.smug-.064*_.laugh+.018*z+.031*E*Vt(S*8.1)+.031*d*Vt(2*p),M-.8*xt+.054*X+.096*_.collar-.045*_.pose,-.76*Et+.13*_.shy+.154*_.smug-.091*_.grin+.106*_.love+.029*Vt(J*2.1),"YXZ"),n?(h.rotation.set(.011+.028*z+.12*d+.17*x-.74*lt,.034*Vt(S*1.52)-.04*d*$t(p),.018*Vt(S*1.81)-.72*Et),l.rotation.set(-lt+.022*Vt(J)+.025*d*$t(p*2),-.81*xt+.086*d*$t(p-.58),-.75*Et+.018*Vt(J*2))):u.rotation.set(-.033-.021*z-.067*d*(1+Vt(2*p))-.16*x-.63*fi(0,lt),.052*Vt(S*2.7),.058*Vt(S*2.45)+.172*d*$t(p-.32)-.61*Et);for(const wt of g)h1(wt,p,d,x,n,j,gt,_.pose+_.shock,W,k);if(n)for(let wt=0;wt<2;wt++){const D=g[wt].shin.position;f.morphTargetInfluences[wt]=xn((D.z-.122)*4.85)}const yt=U&&I>0?o.worldToLocal(U.clone().add(Mn(n?.062:-.062,.048,n?.019:-.019))):null;for(const wt of m)u1(wt,n,a,e,S,p,d,x,_,E,yt,xn(I));c.update(S,y,R,L,{stride:p,pace:d,run:x})}return T(0,0),{root:t,head:c,update:T}}const Ln=Math.PI*2,{sin:ys,cos:As}=Math;function vo(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new Ra(i);return s.colorSpace=Me,s.anisotropy=t===2048?4:1,s}function Ve(n,t,e,i,s,r,o){n.beginPath(),n.fillStyle=o,n.ellipse(t,e,i,s,r,0,Ln),n.fill()}function qn(n,t,e,i,s,r,o="#ffb856"){for(let a=0;a<5;a++){const c=s+a*Ln/5;Ve(n,t+As(c)*i*.52,e+ys(c)*i*.52,i*.49,i*.35,c,r)}Ve(n,t,e,i*.24,i*.24,0,o)}function f1(n){return vo(256,256,t=>{for(let i=0;i<19;i++){const s=i*2.4,r=n(50,111),o=128+As(s)*r,a=128+ys(s)*r;t.strokeStyle="#b26482",t.lineWidth=1.5,t.beginPath(),t.moveTo(128,126),t.quadraticCurveTo(o-5,128+ys(s)*45,o,a),t.stroke(),qn(t,o,a,11,s,"#f4b0cd")}for(let i=0;i<90;i++){const s=i*2.4,r=n(0,85);Ve(t,128+As(s)*r,130+ys(s)*r,n(17,29),n(15,24),s,["#ffa4cb","#ffbfd5","#ffb7d0","#ffceda"][i%4])}const e=Array.from({length:115},(i,s)=>{const r=2.4*s,o=104*Math.sqrt(n(0,1));return[128+As(r)*o,127+ys(r)*o,n(8,21),r]});e.sort((i,s)=>s[1]-i[1]);for(const[i,s,r,o]of e){const a=s>150?["#ffb4d4","#ffcae0","#ff9bc5","#ffc7db"]:["#fff3f3","#ffdde6","#ffe9e7","#ffd2e4"];qn(t,i+1,s+3,r,o,"#d9569030","#d9569030"),qn(t,i,s,r,o,a[Math.floor(n(0,4))],"#ff81ab");for(let c=0;c<5;c++){const l=o+c*Ln/5;Ve(t,i+As(l)*r*.27,s+ys(l)*r*.27,r*.08,r*.07,l,"#fff3cc")}}})}function Rl(n,t){return vo(256,160,e=>{for(let i=0;i<100;i++){const s=n(15,241),r=n(30,127)+(s-128)**2*.0027;e.fillStyle="#558b66",e.fillRect(s-1.5,r,3,166-r),Ve(e,s,r,10,22,n(-1.25,1.25),["#559872","#72b775","#7ac898","#9fce70"][i%4]),Ve(e,s-6,r+23,7,15,-1.1,"#427d53"),Ve(e,s+6,r+33,8,17,.85,"#9dc65d")}for(let i=0;i<27;i++){const s=n(20,236),r=n(20,97)+(s-128)**2*.0027,o=n(6,18);t?(qn(e,s,r+2,o,s,"#c42e60"),qn(e,s,r,o,s,i%2?"#ff4990":"#ff7895"),qn(e,s,r-2,o*.69,s+.6,"#ffbbbc","#d63262")):qn(e,s,r,o*.88,s,i%2?"#ffdf67":"#fffdf0","#e99747")}})}function d1(n,t){return vo(2048,2048,e=>{e.setTransform(64,0,0,64,1024,1024),e.fillStyle="#91c480",e.fillRect(-16,-16,32,32);for(let c=0;c<11e3;c++){const l=c%6?n(.01,.085):n(.4,.9);Ve(e,n(-16,16),n(-16,16),l,l*.49,n(-1,1),c%3?"#d6ec931a":"#2f957820")}for(let c=0;c<4400;c++){const l=n(-14,14),h=n(-15,15);c%23===0?qn(e,l,h,n(.04,.1),l,"#ffffec"):Ve(e,l,h,.025,n(.04,.1),n(-.75,.75),c%2?"#639e65":"#c3dc77")}function s(){e.beginPath(),e.rect(-2.8,-16,5.6,32),e.moveTo(6.45,-3),e.arc(0,-3,6.45,0,Ln),e.rect(-16,-4.36,32,2.72),e.moveTo(3.68,8),e.arc(0,8,3.68,0,Ln),e.rect(-16,6.85,32,2.3)}e.save(),s(),e.clip(),e.fillStyle="#c99fa0",e.fillRect(-16,-16,32,32),e.lineJoin="round";const r=.8;for(let c=-21;c<21;c++)for(let l=-21;l<21;l++){const h=r*(l+.5*(c&1)),f=r*c;e.fillStyle="#fff4dd",e.fillRect(h+.009,f+.009,r-.018,r-.018),e.fillStyle=["#ffe6cf","#f1cebb","#f4d7bd","#fce1c6","#ffebd9","#ffdfce"][Math.floor(n(0,6))],e.fillRect(h+.025,f+.03,r-.05,r-.047)}for(const c of[-1,1])for(const[l,h]of[[.26,"#a3626d"],[.22,"#fdd68d"],[.15,"#af6d79"],[.06,"#ef9c85"]])e.fillStyle=h,e.fillRect(2.6*c-l/2,-15,l,30),e.fillRect(-16,-3+1.18*c-l/2,32,l),e.fillRect(-16,8+.99*c-l/2,32,l);function o(c,l,h){e.save(),e.translate(0,c);for(let u=0;u<h;u++)e.rotate(Ln/h),e.beginPath(),e.moveTo(0,0),e.arc(0,0,l,-.004,Ln/h),e.fillStyle=u%2?"#fff0d2":"#ffe5ce",e.fill(),e.lineWidth=.014,e.strokeStyle="#d6ad98",e.stroke();const f=(u,m,g)=>{e.beginPath(),e.arc(0,0,u,0,Ln),e.lineWidth=m,e.strokeStyle=g,e.stroke()};for(let u=l-.4;u>1;u-=.84)f(u,.023,"#cca792"),f(u+.018,.016,"#fffaf0");f(l-.22,.42,"#ae6d7b"),f(l-.22,.35,"#ffd994"),f(l-.22,.27,"#d7898b"),f(l-.22,.18,"#bd707e"),f(l-.6,.055,"#e1a691"),f(l-.7,.028,"#ffd577");for(let u=0;u<h;u++)e.rotate(Ln/h),e.fillStyle="#ffe8a5",e.beginPath(),e.moveTo(l-.37,0),e.lineTo(l-.22,.21),e.lineTo(l-.07,0),e.lineTo(l-.22,-.21),e.fill(),u%2===0&&qn(e,l-.53,0,.16,Math.PI,"#f4a497");e.restore()}o(8,3.68,24),o(-3,6.45,40);for(let c=0;c<16e3;c++)Ve(e,n(-16,16),n(-16,16),n(.008,.04),.012,.15,"#bf7c7625");e.restore();function a(c,l,h,f){const u=e.createRadialGradient(c,l,0,c,l,h);u.addColorStop(0,"rgba(81,36,82,"+f+")"),u.addColorStop(1,"rgba(81,36,82,0)"),e.fillStyle=u,e.fillRect(c-h,l-h,h*2,h*2)}a(0,-3,3.8,.85);for(const[c,l]of t){a(c,l,3.7,.44),a(c,l,1.15,.55);for(let h=0;h<90;h++)a(c+n(-2.3,3.2),l+n(-3.2,2.3),n(.13,.7),.13)}for(let c=0;c<4200;c++){const[l,h]=t[c%t.length],f=c%3?l+n(-4,4):n(-12,12),u=c%3?h+n(-4,4):n(-13,13),m=n(0,Ln),g=n(.023,.067);Ve(e,f,u+.014,g,g*.59,m,"#af526a60"),Ve(e,f,u,g,g*.59,m,["#ff9ec5","#fff8fc","#ffbbd6"][c%3])}})}function p1(n){return vo(2048,1024,t=>{const e=t.createLinearGradient(0,0,0,552);for(const[i,s]of[[0,"#3868cf"],[.58,"#55a8fc"],[.78,"#82d3ff"],[.94,"#fff4ed"],[1,"#f5d0e2"]])e.addColorStop(i,s);t.fillStyle=e,t.fillRect(0,0,2048,1024);for(let i=0;i<140;i++){const s=n(0,2048),r=n(188,448),o=n(22,128);for(const a of[s,s-2048,s+2048])Ve(t,a,r,o,n(.5,2.6),-.018,"#fffaf550")}for(let i=0;i<18;i++){const s=n(0,2048),r=n(384,510),o=n(.45,1.08);for(let a=0;a<35;a++){const c=n(-76,76),l=4+(.3+.7*As(c/50))*n(4,32),h=n(-9,12)-l*.5;for(const f of[s,s+2048,s-2048])Ve(t,f+c*o,r+h*o+5,l*1.31*o,l*o,0,"#eadff4aa"),Ve(t,f+c*o,r+h*o,l*1.36*o,l*o,0,"#fffef4de")}}})}const{PI:Je,sin:ae,cos:oe,abs:ei}=Math,qi=Je*2;function Fa(){let n=58393;return(t,e)=>(n=Math.imul(1664525,n)+1013904223>>>0,t+(e-t)*n/4294967296)}function m1(n){const t=Fa(),e=new Map,i=new re,s=new xe,r=new Eh,o=new Sh({specular:16768410,shininess:28}),a=new Zn,c=new Mi,l=new gi(1,8,5),h=new Map,f=new O(0,1,0),u=new O,m=new Ji,g=[];function _(T,S,w,v,y,R,L,B,U=0,I=r){const N=I.id+":"+T.id;e.has(N)||e.set(N,{geo:T,mat:I,items:[]});const W=e.get(N);s.position.set(S,w,v),s.scale.set(y,R,L),typeof U=="number"?s.rotation.set(0,U,0):U.isQuaternion?s.quaternion.copy(U):s.rotation.copy(U),s.updateMatrix(),W.items.push([s.matrix.clone().premultiply(i),new zt(B)])}function p(...T){_(c,...T)}function d(T,S,w,v,y,R,L=1,B=1){_(l,T,S,w,v,v*L,v*B,y,0,R)}function x(T,S=12){const w=T+":"+S;return h.has(w)||h.set(w,new pr(T,1,1,S)),h.get(w)}function M(T,S,w,v,y,R,L=1,B=12,U=r){_(x(L,B),T,S,w,v,y,v,R,0,U)}function E(T,S,w,v,y,R=6,L=r){u.set(S[0]-T[0],S[1]-T[1],S[2]-T[2]);const B=u.length();m.setFromUnitVectors(f,u.normalize()),_(x(v,R),(T[0]+S[0])/2,(T[1]+S[1])/2,(T[2]+S[2])/2,w,B,w,y,m,L)}function P(){for(const{geo:T,mat:S,items:w}of e.values()){const v=new Aa(T,S,w.length);w.forEach(([y,R],L)=>{v.setMatrixAt(L,y),v.setColorAt(L,R)}),v.receiveShadow=!S.isMeshBasicMaterial,v.castShadow=S===r||S===o,n.add(v)}e.clear()}return{rand:t,stamp:_,box:p,ball:d,drum:M,limb:E,lit:a,gold:o,stone:r,finish:P,obstacles:g,frame:i}}function g1(n,{rand:t,stamp:e,lit:i}){n.background=new zt(16771815),n.fog=new wa(16771565,11,53);const s=new Re(new gi(49,48,28),new Zn({map:p1(Fa()),side:We,fog:!1,depthWrite:!1}));s.renderOrder=10,n.add(s);const r=new gi(1,10,6);for(let o=0;o<36;o++){const a=o*qi/36,c=t(35,42);e(r,oe(a)*c,-4,ae(a)*c,t(6,13),t(6,12),t(5,11),[8631508,9024196,9621452,8834494][o%4],a,i)}return s}function _1(n,t){const{rand:e,stamp:i,drum:s,limb:r,box:o,ball:a,lit:c,gold:l,obstacles:h}=t,f=[];for(const v of[-1,1]){for(const y of[-10.4,-5.2,.85,5.7,11.65])f.push([v*e(7.15,7.75),y+e(-.33,.33)]);for(let y=0;y<4;y++)f.push([v*e(13.4,15.1),-11+y*7.3]);for(const y of[3.4,9.5])f.push([y*v,15.7])}const u=new Re(new Fs(32,32),new Eh({map:d1(e,f)}));u.rotation.x=-Je/2,u.receiveShadow=!0,n.add(u);const m=new Re(new dr(51,48),new Zn({color:9090197}));m.rotation.x=-Je/2,m.position.y=-.15,n.add(m);const g=new Fs;function _(v){const y=new Zn({map:v,alphaTest:.43});return y.onBeforeCompile=R=>{R.vertexShader=R.vertexShader.replace("#include <project_vertex>",`
        vec4 center = modelViewMatrix * instanceMatrix[3];
        vec2 scale = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));
        float turn = instanceMatrix[0].y * .6 / scale.x;
        vec2 rot = vec2(cos(turn), sin(turn));
        vec4 mvPosition = center;
        mvPosition.xy += mat2(rot.x,rot.y,-rot.y,rot.x) * (position.xy * scale);
        gl_Position = projectionMatrix * mvPosition;
      `)},y}const p=_(f1(e)),d=_(Rl(e,!0)),x=_(Rl(e,!1)),M=[6831699,8475749,7948380,7029329],E=new go(1,0);function P(v,y,R,L,B){i(E,v,y,R,L*.62,L*.3,L*.57,16749245,B);const U=L<1.06||ei(v)>11||R>14?9:14;for(let I=0;I<U;I++){const N=2.4*I,W=2*I/(U-1)-1,k=Math.sqrt(1-W*W),V=L*e(.64,1.26),J=new ke(e(-.7,.7)-W*.65,Je/2-N,e(-1,1),"YXZ"),z=W+e(-.4,.4)+(ae(N)-oe(N))*.23;i(g,v+oe(N)*L*.71*k,y+W*L*.42,R+ae(N)*L*.71*k,V,V*.83,1,z>.38?16776698:z>-.1?16771318:z>-.67?16759508:15175868,J,p)}}function T(v,y,R){const L=M[R%4],B=-Math.sign(v),U=e(.88,1.14),I=[v+e(-.28,.28),e(1.03,1.37),y+e(-.27,.27)],N=[v+.49*B,e(2.16,2.55),y+e(-.27,.27)];r([v,0,y],I,.39,.67,L,9),i(E,...I,.302,.36,.302,L),i(E,...N,.258,.28,.258,L),r(I,N,.28,.83,L,9);for(let k=0;k<6;k++){const V=k*Je/3;r([v,.48,y],[v+oe(V)*.78,0,y+ae(V)*.78],.22,.08,L)}for(let k=0;k<7;k++){const V=k*2.4+R*.23,J=k===6?.33:e(1.35,2.37)*U,z=v+B*.82+oe(V)*J,et=y+ae(V)*J,X=(k===6?6.27:e(4.05,5.49))*U,j=[z*.5+N[0]*.5+e(-.3,.3),(X+N[1])/2-.3,et*.5+y*.5],it=[z,X,et];r(N,j,.165,.67,L),i(E,...j,.12,.131,.12,L),r(j,it,.115,.18,L);const gt=[z+oe(V-.8),X-e(.44,.9),et+ae(V-.8)];if(r(j,gt,.073,.18,L),ei(v)<8&&y<14){const[lt,xt,Et]=j,yt=[lt+.45*ae(V*3),xt+.26,Et+.4*oe(V*3)];r(j,yt,.046,.18,L),i(g,...yt,.42,.36,1,16760539,1+k*2.4,p),i(g,...yt,.47,.34,1,16763621,2.5+k*2.4,p)}P(z,X,et,e(1.25,1.87)*U,k),ei(v)<8&&y<14&&P(...gt,e(.61,1.05),k)}ei(v)<12&&y<13&&h.push({x:v,z:y,r:.49})}f.forEach(([v,y],R)=>T(v,y,R));function S(v,y,R,L,B,U=1){const I=Math.ceil(L*11);i(E,v,y+.06,R,L*.96,.34*U,L*.96,5542241,v),i(g,v,y+.343*U,R,L*1.96,.68*U,1,16776698,v,B);for(let N=0;N<I;N++){const W=qi*N/I,k=e(.7,1.2)*U,V=k*.68,J=L*e(.65,.98);i(g,v+oe(W)*J,y+V*.46,R+ae(W)*J,k,V,1,N%3?16777215:16046842,new ke(-.23,Je/2-W,e(-.18,.18),"YXZ"),B)}}for(const[v,y]of f)S(v,.015,y,.92,v*y>0?d:x,1.19);for(const v of[-1,1]){for(let y=0;y<34;y++){const R=-12+y*.75;if(ei(R+3)<1.67||ei(R-8)<1.48)continue;const L=ei(R+3)<6.45?Math.sqrt(6.45**2-(R+3)**2):0,B=Math.max(2.95,L,3.12+oe(R*.8)*.2,R>0&&R<3.8?6.25-R*.16:0);S(v*(B+.47),.01,R,.43,y%5<3?d:x,.86),S(v*11.74,.01,R,.56,y%4?x:d,1.21)}for(let y=0;y<8;y++)S(v*(3.6+y),.01,-11.7,.62,d,1.1),S(v*(3.6+y),.01,12.8,.62,x,1.15)}function w(v,y){s(v,.11,y,.26,.22,16180693),s(v,.285,y,.21,.16,14393440,.7,12,l),s(v,1.24,y,.089,1.94,5455960,.62);for(const R of[.48,1.8,2.06,2.77])s(v,R,y,.107,.072,15840092,1,12,l);s(v,2.18,y,.125,.22,5650768,2.3,6),s(v,2.48,y,.221,.48,16775100,1.14,6,c),s(v,2.82,y,.318,.28,7358315,.18,6);for(let R=0;R<6;R++){const L=R*qi/6;r([v+ae(L)*.22,2.24,y+oe(L)*.22],[v+ae(L)*.265,2.73,y+oe(L)*.265],.019,1,9921357)}a(v,3,y,.074,16763246,l,1.5),h.push({x:v,z:y,r:.235})}for(const v of[-1,1]){for(const[y,R]of[[4.1,-9.65],[6.96,-1.23],[4.1,6.34],[4.1,10.14]])w(y*v,R);for(const y of[3.38,-8.05]){const R=9.52*v;for(let L=0;L<5;L++)o(R+.141*(L-2),.47,y,.128,.072,2.18,13007204),L<4&&o(R+v*(.3+.035*L),.645+L*.15,y,.069,.135,2.18,11891034);for(const L of[-1,1]){o(R,.368,y+L*.91,.78,.105,.081,5455961),o(R+v*.33,.765,y+L*.91,.07,.82,.072,5455961),o(R,.77,y+L*.91,.72,.073,.1,16760176,0,l);for(const B of[-1,1])o(R+B*.278,.38,y+L*.91,.062,.76,.062,5455961)}for(const L of[-.72,0,.72])h.push({x:R,z:y+L,r:.42})}}}function v1({box:n,stamp:t,drum:e,ball:i,gold:s,lit:r,frame:o}){o.makeScale(.78,.72,.78).setPosition(0,.92,-6.96);const a=16772822,c=14922140,l=12802693,h=16763748,f=new Vi;f.moveTo(-.5,0),f.lineTo(-.5,.68),f.quadraticCurveTo(-.5,.91,0,1),f.quadraticCurveTo(.5,.91,.5,.68),f.lineTo(.5,0),f.closePath();const u=new so(f,5);function m(S,w,v,y,R,L=0){const B=ae(L),U=oe(L);t(u,S,w-.042,v,y+.23,R+.22,1,c,L),t(u,S+B*.021,w,v+U*.021,y+.14,R+.13,1,16776923,L),t(u,S+B*.042,w+.02,v+U*.042,y,R,1,4878754,L),n(S+B*.051,w+.46*R,v+U*.051,.048,R*.91,.04,16766870,L),n(S+B*.051,w+.64*R,v+U*.051,y,.05,.04,16766870,L),n(S,w-.032,v,y+.34,.118,.28,a,L)}function g(S,w,v,y,R,L,B){e(S,v/2,w,y,v,a,1,18);for(const I of[.53,v-2.8,v-.58,v-.08])e(S,I,w,y*1.08,.19,c,1,18),e(S,I+.105,w,y*1.12,.11,a,1,18);if(y>1.3)for(const I of[-1.03,0,1.03])m(S+ae(I)*y,v-2.35,w+oe(I)*y,y*.34,1.41,I),v>6.2&&m(S+ae(I)*y,v-5.25,w+oe(I)*y,y*.33,1.55,I);else m(S,v-2.24,w+y,.33,1.32);e(S,v+.07,w,y*1.22,.16,h,1,18,s),e(S,v+R*.158,w,y*1.24,R*.268,L,.59,18),e(S,v+R*.63,w,y*.785,R*.78,L,.031,18),e(S,v+R*.28,w,y*.8,.076,h,1,18,s),e(S,v+R*.84,w,y*.221,.071,h,1,18,s);const U=v+R;if(i(S,U,w,.158,h,s,1.18),e(S,U+.37,w,.047,.79,h,.15,7,s),B){const I=Math.min(y,1.55);e(S,U+.46*I,w,.037,.92*I,11955284),t(p,S,U+.888*I,w,I,I,I,16729721,0,r)}}const _=new Vi;_.moveTo(0,0),_.lineTo(.44,.03),_.lineTo(.74,-.066),_.lineTo(1.36,-.038),_.lineTo(1.04,-.245),_.lineTo(1.27,-.45),_.lineTo(.73,-.52),_.lineTo(.35,-.41),_.lineTo(0,-.45);const p=new so(_);n(0,3.32,-21,22,6.65,4.2,16767956),n(0,6.58,-21,22.46,.34,4.46,a),n(0,6.87,-21,21.5,.35,4.23,9074861),n(0,5.5,-19.8,5,11,4,16771802),n(0,10.98,-19.8,5.42,.32,4.44,c),n(0,11.18,-19.8,5.44,.132,4.46,h,0,s);for(let S=-8;S<=8;S++)n(S*1.25,7.15,-19,.68,.87,.42,a);g(0,-21.35,11.35,2.04,4.74,6444180,!0);for(const S of[-1,1]){g(S*2.38,-18.98,9.96,.91,3.84,10700154,!1),g(S*5.38,-20.46,8.64,1.82,4.71,6448812,!0),g(S*8.1,-22.5,7.86,1.07,3.14,10110589,!1),g(S*10.64,-19.7,6.45,1.42,3.55,5461133,!0),g(S*3.36,-15.61,4.18,1.3,2.48,9458061,!1);for(let w=0;w<4;w++)m((w*1.51+3.43)*S,3.6,-18.86,.63,1.98),n(S*(2.85+w*1.51),3.11,-18.82,.32,6.2,.36,a);for(const w of[1.1,1.64])m(S*w*.73,5.17,-17.75,.25,1.01);n(S*1.63,3.04,-17.65,.34,6.08,.45,c),n(S*1.63,6.12,-17.65,.51,.22,.56,h,0,s),n(S*1.63,3.8,-17.376,.52,3.19,.025,l),n(S*1.63,3.85,-17.333,.224,.224,.022,h,new ke(0,0,Je/4),s)}t(u,0,0,-17.74,3.02,5.01,1,h),t(u,0,0,-17.69,2.72,4.89,1,6895441);for(let S=-5;S<=5;S++){const w=4.73-ei(S)*.15;n(S*.237,w/2,-17.65,.22,w,.061,11297634)}for(const S of[-1,1]){for(const w of[.42,2.81,3.67]){n(S*.676,w,-17.586,1.21,.106,.08,5846100);for(let v=0;v<3;v++)i(S*(.25+v*.4),w,-17.512,.041,h,s)}i(.32*S,1.64,-17.516,.143,h,s),n(.32*S,1.64,-17.548,.271,.271,.06,5846100,new ke(0,0,Je/4))}const d=new dr(1,40);for(const[S,w,v]of[[1.39,-17.78,l],[1.28,-17.76,h],[1.13,-17.74,6313337],[1.05,-17.72,16773065]])t(d,0,9.28,w,S,S,1,v);for(let S=0;S<12;S++){const w=S*qi/12;n(ae(w)*.891,9.28+oe(w)*.891,-17.69,.074,.2,.033,11757911,new ke(0,0,-w))}n(.27,9.52,-17.64,.071,.85,.036,4730197,new ke(0,0,-.84)),n(-.14,9.47,-17.63,.09,.54,.036,4730197,new ke(0,0,.65)),i(0,9.28,-17.57,.117,h,s),o.identity(),n(0,.35,-22,18,1.12,6,12290202),n(0,.835,-22,18.38,.183,6.4,a);for(let S=0;S<8;S++){const w=(8-S)*.115;n(0,w/2,-18.67+S*.39,4.29,w,.4,c),n(0,w-.035,-18.67+S*.39,4.3,.075,.438,a)}function x(S,w,v,y,R){const L=B=>[S+B*oe(v),w-B*ae(v)];for(let B=-y;B<=y;B++){if(R&&B===0)continue;const[U,I]=L(B*2.64);if(n(U,.82,I,.49,1.64,.49,a),n(U,1.62,I,.63,.13,.63,c),n(U,1.731,I,.58,.146,.58,a),i(U,1.96,I,.174,h,s,1.34),B===y||R&&B===-1)continue;const[N,W]=L((B+.5)*2.64);n(N,.289,W,2.65,.58,.4,16109506,v),n(N,.608,W,2.65,.097,.478,a,v);for(const k of[.79,1.36])n(N,k,W,2.66,.054,.065,6705521,v);for(let k=0;k<7;k++){const[V,J]=L(B*2.64+.42+k*.3);n(V,1.01,J,.043,.94,.043,6441825),e(V,1.555,J,.061,.15,h,.04,4,s)}}}x(0,-12.68,0,5,!0),x(0,13.65,0,5,!1),x(-12.68,.5,Je/2,5,!1),x(12.68,.5,Je/2,5,!1);const M=Fa(),E=new Ua([new ct(.44,-.5),new ct(1,-.3),new ct(.8,.054),new ct(.45,.329),new ct(.08,.496),new ct(0,.5)],6),P=new Da(1,1,4),T=new Mi;for(let S=0;S<62;S++){const w=(S/62+.5)*qi,v=ae(w),y=oe(w);if(y<-.92)continue;const R=M(28,33),L=M(1.8,3.5),B=M(1.34,3.82);t(T,v*R,B/2-.17,y*R,L,B,L*.8,[16767932,16102822,16772055][S%3],w,r),t(P,v*R,B+.66,y*R,L*.78,1.68,L*.78,[7757709,13074586,7641002][S%3],w+Je/4,r);for(const U of[-1,0,1]){const I=U*L*.26;t(T,v*(R-L*.4)+y*I,B-.91,y*(R-L*.4)-v*I,.31,.68,.09,6642304,w,r)}for(let U=0;U<3;U++){const I=w+.027*U,N=M(17,22),W=M(1.6,3.85);t(E,ae(I)*N,W/2-.32,oe(I)*N,.958,W,.958,[8109217,7518362,11522447][U],I)}}for(const S of[-1,1]){for(let w=0;w<6;w++){const v=S*(2.74+.98*w),y=w%3===0?2.35:1.26;t(E,v,y/2,-18.12,.64,y,.64,w%2?5805184:8500342)}for(let w=0;w<4;w++){const v=.21*(4-w);n(S*2.28,v/2,-18.47+w*.8,.39,v,.81,a),n(S*2.28,v,-18.47+w*.8,.43,.084,.82,c)}}}function x1(n,t){const{stamp:e,drum:i,ball:s,gold:r,obstacles:o}=t,a=16772053,c=16761948,l=12225167;o.push({x:0,z:-3,r:2.45});function h(S,w,v,y,R=1){i(0,w+v/2,-3,S,v,y,R,48,y===c?r:void 0)}h(2.45,0,.096,l),h(2.43,.096,.097,a,.97),h(2.35,.19,.046,c),h(2.29,.236,.31,15911358),h(2.34,.546,.055,c),h(2.4,.6,.117,a);const f=new zi(1,.056,8,48),u=new ke(Je/2,0,0);e(f,0,.719,-3,2.253,2.253,1.62,a,u);for(let S=0;S<32;S++){const w=qi*S/32,v=new ke(0,w,Je/4,"YXZ");t.box(ae(w)*2.28,.376,-3+oe(w)*2.28,.174,.174,.06,c,v,r),t.box(ae(w)*2.316,.376,-3+oe(w)*2.316,.114,.114,.02,S%2?12146037:4962999,v,r)}h(.75,.7,.225,a,.67),h(.562,.916,.075,c),h(.47,.99,.885,a,.73),h(.42,1.58,.09,c),h(.47,1.66,.34,a,2.32),h(1.107,1.98,.074,c),h(1.15,2.05,.13,a),e(f,0,2.184,-3,1.08,1.08,.89,c,u,r),h(.435,2.18,.142,a,.79),h(.278,2.31,.235,c,.47);const m=new Vi;m.moveTo(0,.58),m.bezierCurveTo(-.2,.86,-.56,.69,-.4,.385),m.quadraticCurveTo(-.32,.23,0,0),m.quadraticCurveTo(.32,.23,.4,.385),m.bezierCurveTo(.56,.69,.2,.86,0,.58);const g=new mo(m,{depth:.12,bevelSegments:2,bevelThickness:.062,bevelSize:.054,curveSegments:11});e(g,0,2.56,-3.06,1,1,1,c,-.12,r),e(g,0,2.62,-3.095,.79,.79,1.56,15024758,-.12,r),s(-.15,3.09,-2.828,.053,16774898,t.lit,1.31);const _={value:0},p=new mi({uniforms:{t:_},vertexShader:`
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
      }`}),d=new dr(1,56);for(const[S,w]of[[2.18,.732],[1.035,2.195]])e(d,0,w,-3,S,S,S,16777215,new ke(-Je/2,0,0),p);const x=new Sh({color:7857663,emissive:4360620,shininess:36,specular:13434879}),M=[];for(let S=0;S<2;S++){const w=S?[[.27,2.319,0],[1.1,3.21,0],[1.912,.729,0]]:[[1.02,2.183,0],[1.45,2.37,0],[1.6,.729,0]],v=new La(...w.map(L=>new O(...L))),y=new mr(v,22,S?.029:.046,6,!1),R=S?8:12;for(let L=0;L<R;L++){const B=L*qi/R+(S?.35:.18);e(y,0,0,-3,1,1,1,16777215,B,x),M.push({curve:v,a:B,x:oe(B),z:-ae(B),rate:1.02+S*.33}),s(w[2][0]*oe(B),.74,-3-w[2][0]*ae(B),.116,12779518,t.lit,.32)}}const E=new Aa(new go(1,0),new Zn({color:14876671}),M.length*8);E.instanceMatrix.setUsage(Yl),n.add(E);const P=new xe,T=new O;return S=>{_.value=S,M.forEach((w,v)=>{for(let y=0;y<8;y++){const R=(S*w.rate+y*.125+v*.611)%1;if(w.curve.getPoint(R,T),y<5){P.position.set(w.x*T.x,T.y,-3+w.z*T.x);const L=ae(w.a*5.12+y*8.7);P.position.x-=w.z*L*.084,P.position.y+=L*.042,P.position.z+=w.x*L*.084,P.scale.set(.021,.048,.021)}else{w.curve.getPoint(1,T);const L=ae(v*17+y*7.6)*R*.26;P.position.set(w.x*T.x+L,.746+R*(1-R)*(v%3+.92)*.48,-3+w.z*T.x-.5*L),P.scale.setScalar(.031*(1.3-R))}P.updateMatrix(),E.setMatrixAt(v*8+y,P.matrix)}}),E.instanceMatrix.needsUpdate=!0}}function M1(n,t){const e=new _e;e.setAttribute("position",new Xt([0,-.28,0,.55,.04,0,.4,.13,.64,.14,.2,.92,0,.18,.68,-.18,.2,.95,-.48,.14,.69,-.54,.04,-.13,0,-.09,-.84],3));const i=[];for(let c=1;c<9;c++)i.push(0,c,c%8+1);e.setIndex(i);const s=470,r=new Aa(e,new Zn({side:Ze}),s);r.instanceMatrix.setUsage(Yl),r.frustumCulled=!1,n.add(r);const o=new xe,a=[];for(let c=0;c<s;c++)a.push([t(-13,13),t(-14,14),t(0,8),t(.37,.86),t(.027,.075)]),r.setColorAt(c,new zt([16772345,16757200,16747959,16767194][c%4]));return(c,l)=>{for(let h=0;h<s;h++){const[f,u,m,g,_]=a[h],p=c*g,d=8-(p+m)%8;o.position.set(f+.73*ae(p+h)+1.05*oe(p*.55+u),d,u+.91*oe(p+h)),o.rotation.set(m+p*2.7,3*p+f,m+2.1*p);const x=l?Zl.smoothstep(o.position.distanceTo(l.position),.75,2.85):1;o.scale.setScalar(_*x*Math.min(1,d*4,(8-d)*4)),o.updateMatrix(),r.setMatrixAt(h,o.matrix)}r.instanceMatrix.needsUpdate=!0}}function y1(n){const t=m1(n),e=g1(n,t);_1(n,t),v1(t);const i=x1(n,t),s=M1(n,t.rand);return t.finish(),{obstacles:t.obstacles,update(r,o,a){a&&e.position.copy(a.position),i(r),s(r,a)}}}function S1(n){const t=new Vi;t.moveTo(0,-.9),t.bezierCurveTo(-.22,-.65,-1,.01,-.94,.46),t.bezierCurveTo(-.88,1.02,-.24,1.07,0,.54),t.bezierCurveTo(.24,1.07,.88,1.02,.94,.46),t.bezierCurveTo(1,.01,.22,-.65,0,-.9);const e=new Vi;e.moveTo(0,1.3);for(let c=1;c<=8;c++){const l=c*Math.PI/4,h=c%2?.31:1;e.lineTo(.87*h*Math.sin(l),1.3*h*Math.cos(l))}const i=new _i({color:16761666,emissive:9916685,roughness:.41}),s=new _i({color:16524122,emissive:8917305,roughness:.3}),r=[t,e].map(c=>new mo(c,{depth:.16,bevelThickness:.12,bevelSize:.09,bevelSegments:2,curveSegments:9})),o=new Dn,a=Array.from({length:16},(c,l)=>{const h=new Re(r[l%2],l%2?i:s);return o.add(h),h});return n.add(o),(c,l,h,f,u,m)=>{const g=h==="end",_=h==="menu",p=h==="reply";o.visible=g||_||p,o.visible&&(o.position.lerpVectors(c,l,.5),o.rotation.y=f,a.forEach((d,x)=>{const M=x%2===0,E=(x>>1)%2?-1:1,P=_?4.9:g?3.75:2.3,T=(u/P+x*.381)%1;if(d.visible=(m||!M)&&(g||x<8)&&(!p||u<P),!d.visible)return;const S=.79+.24*(.5+.5*Math.sin(x*11+3*T))+T*.12,w=(M?.049:.028)*Math.sin(T*Math.PI)*(p?Math.min(u*4,1,(P-u)*3):1);d.scale.setScalar(w),d.position.set(E*S,.94+T*1.35,.015+Math.sin(x*.37)*.12),d.rotation.set(-.19,.4*Math.sin(u*2+x),M?E*(.32+.22*Math.sin(x+u)):u*1.1)}))}}const Yi=[{title:"城门口的惯犯",place:"樱花大道",ask:"站住！这个月你已经路过本王的城堡三十二次了。今天又想干什么？",opts:[["我只是路过，顺便路过你的心。",5,8,"那你走慢点。上次路过得太快，本王还没来得及……收过路费。","pose","shy"],["听说这里有 Wi-Fi，我来蹭网。",0,18,"密码是「离我远点」，全小写。……哎！站近点，外面信号差。","smug","glasses"],["想看一下王冠，淘宝同款吗？",-4,25,"对，买一送一。下单三年了，今天才把你这个赠品送到。","shock","grin"]]},{title:"耳朵的秘密",place:"花径转角",ask:"盯着本王的耳朵看了一路。你那颗心，隔着三棵树都听得见。",opts:[["我可以把心跳调成蓝牙模式。",7,5,"不许配对其他设备。……上面写着「连接成功」，你别乱按。","smug","love"],["像两片尊贵的薯片。",-2,16,"你凑这么近，是想听海，还是想听本王嚼碎你的年终奖？","laugh","cold"],["我能摸一下吗？就一下！",2,22,"不行。……手伸出来，掌心朝上。是我的耳朵想碰你。","shy","shy"]]},{title:"暖气的阴谋",place:"东侧花廊",ask:"本王从不脸红。刚才只是城堡的暖气开太大了。对，露天的也开了。",opts:[["把空调调成「心动制冷」。",8,7,"遥控器给我。你刚才按的是「送风」，怎么把手也送过来了？","wave","shy"],["你脸红得像熟透的番茄。",-5,20,"厨房！今晚加一道番茄炒蛋。番茄在这儿，笨蛋也在这儿。","shock","grin"],["遵命，陛下。臣先跪为敬。",3,12,"平身！……你先别起来。管家！把订婚用的地毯撤了，谁让你铺的！","bow","shock"]]},{title:"落水考验",place:"许愿喷泉",ask:"认真回答。我跟王冠一起掉水里，你先捞谁？",opts:[["先救你，因为王冠会游泳。",9,4,"它不会。……但本王会。练了三年，就等你跳下来，换我把你捞走。","pose","love"],["先救王冠，毕竟它比较贵。",-8,10,"恭喜，你和它很般配。婚礼就在水底办，我负责往里扔硬币。","collar","cold"],["我先拍照发朋友圈。",-3,30,"记得选双人合照。三、二、一……你也给本王下来吧！","shock","laugh"]]},{title:"最后的告白",place:"城堡台阶",ask:"最后一个问题。把王冠摘下来，城堡也搬走……你喜欢的是本王，还是本王的王位？",opts:[["喜欢你。王位可以留给我们的猫。",12,3,"我们的……猫？本王没同意啊。……橘的吧，显得富贵。","shy","love"],["王位。你可以坐我旁边。",-10,12,"行。王位刚送去翻修。你先在旁边扎个马步，本王坐哪儿你知道吧？","collar","glasses"],["我喜欢你头上的 Wi-Fi 信号。",-2,28,"很好。即日起更改密码。大写的「滚」，后面加五百二十个感叹号。","laugh","grin"]]}],xo=[{name:"王冠共享协议",kind:"真爱",hint:"好感至少 32，精神污染低于 65",mood:["shy","love"],body:"天王踮起脚，把王冠往他头上一扣。「从今天起，你就是本王唯一认可的麻烦。」刀疤男难得没接话。他正忙着把两个人牵着的手，偷偷换成十指相扣。"},{name:"本王才没有喜欢你",kind:"傲娇",hint:"好感 12～31，精神污染低于 65",mood:["smug","shy"],body:"「只是暂时允许你留下。」她说。刀疤男低头看见，王座旁的小凳子上刻着自己的名字。下面还有一行小字，「暂时，期限九十九年」。"},{name:"请勿靠近王室",kind:"普通",hint:"好感低于 12，精神污染低于 65",mood:["collar","cold"],body:"刀疤男被封为「王国一级噪音源」，礼送出城。他对着禁入告示整理领口，发现背面有一行熟悉的字迹。「下次走侧门。别嚷嚷。」"},{name:"精神污染统治世界",kind:"隐藏",hint:"把精神污染推到 65 或以上",mood:["laugh","grin"],body:"这场告白最终发展成了双人脱口秀。天王负责捧哏，刀疤男负责冷场。第二天王国取消供暖，全靠臣民跺脚取暖。两人巡演的第一站叫「蜜月」。"}],Cl=n=>Math.min(100,Math.max(0,n));function Oa(n,t){return n>=32&&t<65?0:t>=65?3:n<12?2:1}function E1(){return{answers:[],used:!1,stage:"walk"}}function b1(n){return!!n&&Array.isArray(n.answers)&&n.answers.length<=5&&n.answers.every(t=>Number.isInteger(t)&&t>=0&&t<3)&&typeof n.used=="boolean"&&(n.stage==="reply"?n.answers.length>0:["walk","ask"].includes(n.stage)&&n.answers.length<5)}function Ba(n){let t=0,e=0;return n.forEach((i,s)=>{const[,r,o]=Yi[s].opts[i];t=Cl(t+r),e=Cl(e+o)}),{affection:t,chaos:e,ending:xo[Oa(t,e)].name}}function T1(n,t){return n.stage!=="ask"||n.answers.length>=Yi.length||![0,1,2].includes(t)?!1:(n.stage="reply",n.answers.push(t),!0)}function w1(n){return!n.answers.length||n.used||n.stage==="end"?!1:(n.answers.pop(),n.used=!0,n.stage="ask",!0)}function A1(n){return n.stage!=="reply"?!1:(n.stage=n.answers.length===Yi.length?"end":"walk",!0)}const{sin:qe,cos:fn,atan2:za,abs:ra,hypot:vs,min:js,max:ti,exp:jr,PI:xs}=Math,{clamp:un,lerp:R1}=Zl,Xr=(n,t,e)=>new O(n,t,e),Ks=n=>za(qe(n),fn(n)),Pl=[[1.2,3.5,.1],[4.8,1.5,.35],[4.8,-3.5,-.25],[3.1,-6.6,.72],[0,-9,.07]],Ri=(n,t)=>za(t.x-n.x,n.z-t.z),qr=(n,t,e)=>{n.rotation.y+=Ks(t-n.rotation.y)*(1-jr(-e*13))};function C1({root:n,marker:t,stick:e,stickPad:i,quality:s}){const r=new cg,o=new gn(50,1,.04,120),a=new ph({antialias:!0,alpha:!1,powerPreference:"high-performance"});a.shadowMap.enabled=!0,a.shadowMap.type=Fl;const c=a.domElement;c.setAttribute("aria-label","樱花庭院 · 拖动转向"),n.appendChild(c);const l=new bl(16772827,2);l.position.set(-6,12,8),l.castShadow=!0,Object.assign(l.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:.1,far:46}),l.shadow.camera.updateProjectionMatrix(),l.shadow.mapSize.set(2048,2048),l.shadow.bias=-4e-4,l.shadow.normalBias=.016;const h=new bl(16772601,1.06);h.position.set(4,4,-7),r.add(new Hg(16774906,15975132,1.85),l,h);const f=y1(r),u=S1(r),m=Al(!1),g=Al(!0),_=m.root,p=g.root,d=_.position,x=p.position;r.add(_,p);const M=document.createElement("canvas");M.width=M.height=96;const E=M.getContext("2d"),P=E.createRadialGradient(48,48,0,48,48,47);P.addColorStop(0,"#53233888"),P.addColorStop(.65,"#61234544"),P.addColorStop(1,"#54243200"),E.fillStyle=P,E.fillRect(0,0,96,96);const T=new Zn({map:new Ra(M),transparent:!0,depthWrite:!1});for(const tt of[_,p]){const q=new Re(new Fs(1.08,.72),T);q.rotation.x=-xs/2,q.position.y=.027,tt.add(q)}const S=g.head.crown,w=S.position.clone();function v(tt){const q=tt?m:g;S.parent!==q.head.root&&(q.head.root.add(S),S.position.copy(w),tt&&(S.position.y+=.012))}let y,R,L,B,U;function I(){y=innerWidth,R=innerHeight,L=y/R,B=L<=1.1,U=R<=600&&!B,o.aspect=L,a.shadowMap.enabled=s,a.setPixelRatio(js(devicePixelRatio,s?1.85:1,Math.sqrt((s?28e5:95e4)/(y*R)))),a.setSize(y,R),o.updateProjectionMatrix()}I(),addEventListener("resize",I);const N=new Set;let W=null,k=null,V=0,J=0,z=0,et=.25,X=3.6,j="",it=0,gt=0,lt=0,xt=0,Et=Xr(),yt=0,wt=0,D=null,ht=!1,Q=null,ot=0,$=0,At=performance.now();const dt=()=>!ht&&j==="walk";function A(){dt()&&(Q=Ri(d,x))}function b(){V=J=0,k=null,i.style.translate="0 0"}function G(){b(),W=null,N.clear()}addEventListener("blur",G),document.addEventListener("visibilitychange",G),addEventListener("keydown",tt=>{if(!dt()||tt.metaKey||tt.altKey||tt.ctrlKey)return;const q=tt.key.toLowerCase();["w","a","s","d","shift","arrowleft","arrowright","arrowup","arrowdown"].includes(q)&&(tt.repeat||N.add(q),tt.preventDefault()),q==="f"&&!tt.repeat&&A(),q==="q"&&!tt.repeat&&(ot=1.55)}),addEventListener("keyup",tt=>N.delete(tt.key.toLowerCase())),c.addEventListener("pointerdown",tt=>{!dt()||W||(c.setPointerCapture(tt.pointerId),W={id:tt.pointerId,x:tt.clientX,y:tt.clientY},Q=null)}),c.addEventListener("pointermove",tt=>{!dt()||W?.id!==tt.pointerId||(z=Ks(z+(tt.clientX-W.x)*.0055),et=un(et+(tt.clientY-W.y)*.004,-.12,.91),W.x=tt.clientX,W.y=tt.clientY)}),c.addEventListener("wheel",tt=>{dt()&&(X=un(X+tt.deltaY*.0025,2.35,5.2))},{passive:!0});function rt(tt){const q=e.getBoundingClientRect(),Rt=q.width*.365,It=tt.clientX-q.left-q.width/2,Tt=tt.clientY-q.top-q.height/2,mt=ti(Rt,vs(It,Tt));V=It/mt,J=-Tt/mt,i.style.translate=V*Rt+"px "+-J*Rt+"px"}e.addEventListener("pointerdown",tt=>{!dt()||k!==null||(e.setPointerCapture(tt.pointerId),k=tt.pointerId,rt(tt))}),e.addEventListener("pointermove",tt=>{tt.pointerId===k&&rt(tt)});for(const tt of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(tt,q=>{q.pointerId===k&&b()}),c.addEventListener(tt,q=>{q.pointerId===W?.id&&(W=null)});function st(tt,q){D=tt,j=D?.stage||"menu",it=0,ot=0,Q=null,G();const Rt=D?D.answers.length-+(j==="reply"||j==="end"):0;gt=Rt;const[It,Tt,mt]=Pl[Rt];if($=mt,Et.set(It,0,Tt),j==="menu")d.set(-.452,0,4.54),x.set(.452,0,4.47),$=0,xt=0,_.rotation.y=.03,p.rotation.y=-.17;else if(j==="walk"){if(Rt||(d.set(-1.25,0,8),x.copy(Et),p.rotation.y=xs-Ri(x,d)),z=Ri(d,Et),et=.245,X=3.6,q?.length===8&&q.every(Number.isFinite)){const[_t,Lt,Nt,Zt,Bt,at,F,ft]=q;d.set(un(_t,-12,12),0,un(Lt,-12,13)),x.set(Nt,0,Zt),z=Bt,et=at,X=F,p.rotation.y=ft}else if(Rt&&(x.distanceTo(Et)>6.9||q===!0)){const[_t,Lt,Nt]=Pl[Rt-1];d.set(_t-.96*fn(Nt),0,Lt+.96*qe(Nt)),x.copy(Et),z=Ri(d,x)}_.rotation.y=xs-z}else if(x.copy(Et),d.set(It-.94*fn(mt)+.07*qe(mt),0,Tt+.94*qe(mt)+.07*fn(mt)),_.rotation.y=mt+.46,p.rotation.y=mt-.44,j==="end"){const{affection:_t,chaos:Lt}=Ba(D.answers);wt=Oa(_t,Lt),$=.02,d.set(-.45,0,4.48),x.set(.45,0,4.4),_.rotation.y=$+.15,p.rotation.y=$-.25}v(j==="end"&&wt===0)}function nt(tt,q){let Rt=!1;for(let It=0;It<2;It++)for(const Tt of[...f.obstacles,{x:x.x,z:x.z,r:.25}]){const mt=Tt.r+.32,_t=tt-Tt.x,Lt=q-Tt.z,Nt=vs(_t,Lt);Nt<mt&&(Rt=!0,tt=Tt.x+(Nt?_t/Nt:1)*mt,q=Tt.z+(Nt?Lt/Nt:0)*mt)}(Rt||ra(tt)>12||q>13||q<-12)&&(yt=.82),d.set(un(tt,-12,12),0,un(q,-12,13))}const bt=(...tt)=>tt.some(q=>N.has(q))?1:0;function vt(tt){Q!==null&&(z+=Ks(Q-z)*(1-jr(-tt*10)),ra(Ks(Q-z))<.02&&(Q=null),et=R1(et,.245,1-jr(-tt*10)));const q=x.distanceTo(Et),Rt=q>.01?js(q/tt,2.25):0;Rt?(qr(p,xs-Ri(x,Et),tt),x.lerp(Et,js(1,Rt*tt/q))):qr(p,xs-Ri(x,d),tt);const It=bt("d","arrowright")-bt("a","arrowleft")+V,Tt=bt("w","arrowup")-bt("s","arrowdown")+J,mt=vs(It,Tt);let _t=0;if(yt-=tt,ot-=tt,mt>.07){const ut=(qe(z)*Tt+fn(z)*It)/mt,Pt=(-fn(z)*Tt+qe(z)*It)/mt;_t=(bt("shift")||vs(V,J)>.88?4.2:2.5)*js(1,mt),qr(_,za(ut,Pt),tt),nt(d.x+ut*_t*tt,d.z+Pt*_t*tt),ot=0}else ot>0&&qr(_,-z,tt);m.update(lt,tt,{speed:_t,mood:ot>0?"pose":yt>0?"collar":"idle"}),g.update(lt,tt,{speed:Rt,mood:Rt?"idle":it%6<1.1?"wave":"idle"});const Lt=X*fn(et),Nt=B?1.08:1.32,Zt=Xr(d.x-Lt*qe(z)+Nt*fn(z),1.28+X*qe(et),d.z+Lt*fn(z)+Nt*qe(z)),Bt=Xr(d.x,1.34,d.z);for(const ut of f.obstacles){const Pt=Zt.x-d.x,Ct=Zt.z-d.z,jt=ut.x-d.x,Jt=ut.z-d.z,ce=un((Pt*jt+Ct*Jt)/(Pt*Pt+Ct*Ct),0,1),Ee=vs(jt-Pt*ce,Jt-Ct*ce);if(Ee<ut.r+.1&&ce>.01){const te=ce-Math.sqrt((ut.r+.1)**2-Ee**2)/vs(Pt,Ct);Zt.lerp(Bt,1-un(te,.19,1))}}Zt.y=ti(1.64,Zt.y),o.position.copy(Zt),o.lookAt(d.x+.52*qe(z)+.53*Nt*fn(z),1.15,d.z-.52*fn(z)+.53*Nt*qe(z)),o.clearViewOffset(),o.fov=B?64:50,o.updateProjectionMatrix(),o.updateMatrixWorld();const at=x.clone();at.y=2.21,at.project(o);const F=at.z<1&&at.z>0&&ra(at.x)<.94&&at.y<.77&&at.y>-.77,ft=Ks(Ri(d,x)-z);t(F,un(y*(F?.5+.5*at.x:ft>=0?.945:.055),32,y-32),un(R*(F?.5-.5*at.y:.5),js(R*.34,116),R-65),d.distanceTo(x),q>.05,ft)}function St(tt){const q=j==="menu",Rt=j==="end",It=j==="ask",Tt=q||Rt;xt+=tt;let mt;q?mt=[xt%9<4?"smug":xt%9<6?"pose":"collar",xt%8<4.8?"grin":xt%8<6.2?"glasses":"shy"]:Rt?mt=xo[wt].mood:It?mt=[["smug","pose","collar","shock","shy"][gt],["glasses","smug","shy","cold","love"][gt]]:mt=Yi[gt].opts[D.answers[gt]].slice(4,6);const _t=!Tt&&it>.1&&it<3.5,Lt=Rt&&wt===0?Xr(0,.89,4.62):null,Nt=un(it*1.45,0,1);m.update(lt,tt,{mood:mt[0],look:Tt?.13:.1,talk:!1,handTarget:Lt,handWeight:Nt}),g.update(lt,tt,{mood:mt[1],look:Tt?.02:-.12,talk:_t,handTarget:Lt,handWeight:Nt});const Zt=d.clone().lerp(x,.5),Bt=qe(lt*.51)*.019,at=$+Bt,F=q?B?.49:.653:Rt&&!B?U?.728:.686:.5,ft=q?B?ti(2.7,1.88/L):ti(1.64,3.13/L):Rt?B?ti(3,1.96/L):ti(1.84,(U?3.52:3.3)/L):B?ti(3.06,2/L):ti(1.97,2.68/L),ut=q?B?.46:.43:Rt?B?.3:.387:B?.31:U?.319:.335,Pt=ft*(1+jr(-it*4)*.045),Ct=q?43:B?54:42,jt=Pt/(2*Math.tan(Ct*xs/360)),Jt=1.685;o.position.set(Zt.x+qe(at)*jt,Jt-(q?.1:.018)+qe(lt*.7)*.016,Zt.z+fn(at)*jt),o.lookAt(Zt.x,Jt,Zt.z),o.fov=Ct,o.setViewOffset(y,R,(.5-F)*y,(.5-ut)*R,y,R),o.updateProjectionMatrix()}function Dt(tt){if(requestAnimationFrame(Dt),document.hidden||ht){At=tt;return}const q=un((tt-At)/1e3,.001,.1);At=tt,lt+=q,it+=q,dt()?vt(q):St(q);const Rt=j==="menu"||j==="end"&&wt<=1||j==="reply"&&Yi[gt].opts[D.answers[gt]][1]>0;u(d,x,j,$,it,Rt),f.update(lt,q,o),a.render(r,o)}return st(null),requestAnimationFrame(Dt),{change:st,straighten:A,canTalk:()=>dt()&&x.distanceTo(Et)<.05&&d.distanceTo(x)<2.12,moving:()=>x.distanceTo(Et)>=.05,save:()=>[d.x,d.z,x.x,x.z,z,et,X,p.rotation.y],pause(tt){ht=tt,G()},quality(tt){s=tt,I()},release:G,pose(){dt()&&(ot=1.6)}}}const P1={heart:'<path d="M12 21C7 17 2 13 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 5-5 9-10 13" fill="#ff506f"/><path d="M5 8q.3-2 2-2" stroke="#fff" stroke-width="1.5"/>',play:'<path d="m6 3 15 9-15 9z" fill="#5ad5b5"/>',crown:'<path d="M4 17 2 5l5 5 5-8 5 8 5-5-2 12zM5 20h14" fill="#ffcb45"/><path d="m12 10-1.5 2 1.5 2 1.5-2z" fill="#fa5574" stroke-width="1"/>',book:'<path d="M2 4q5-2 10 2 5-4 10-2v15q-6-1-10 2-4-3-10-2Z" fill="#ffa079"/><path d="M12 6v15M5 8l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1"/>',gear:'<path fill="#90d8ea" d="m10 2-1 3-2 1-3-1-2 4 2 2v2l-2 2 2 4 3-1 2 1 1 3h4l1-3 2-1 3 1 2-4-2-2v-2l2-2-2-4-3 1-2-1-1-3Z"/><circle fill="#fffaed" cx="12" cy="12" r="3.5"/>',star:'<path d="m12 1 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#ffdc67"/>',sound:'<path fill="#ff9d7a" d="M3 9h4l6-5v16l-6-5H3Z"/><path d="M16 8q4 4 0 8m3-11q6 7 0 14"/>',muted:'<path d="M3 9h4l6-5v16l-6-5H3Z" fill="#fff"/><path d="m16 9 6 6m0-6-6 6"/>',ghost:'<path fill="#c19bff" d="M3 21V11a9 9 0 0 1 18 0v10l-5-3-4 3-4-3Z"/><path d="M8 10l1 1m7-1-1 1" stroke-width="2.7"/>',help:'<path d="M7 8C6 1 18 1 17 8c0 4-5 3-5 7" stroke-width="3"/><circle cx="12" cy="20" r="1" fill="currentColor"/>',full:'<path d="M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5" stroke-width="2.6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16" stroke-width="3"/>',x:'<path d="m5 5 14 14M19 5 5 19" stroke-width="3"/>',home:'<path d="M2 11 12 2l10 9h-3v10h-5v-7h-4v7H5V11Z" fill="#ffa47d"/>',pin:'<path d="M12 22Q4 15 4 10a8 8 0 1 1 16 0q0 5-8 12z" fill="#ff7396"/><circle cx="12" cy="10" r="3" fill="#fff"/>',undo:'<path d="m8 3-6 6 6 6V11h6q7 0 4 6-1 2-5 2h-1q7 3 10-3 2-9-8-9H8Z" fill="#ff8aaa"/>',chat:'<path d="M3 3h18v15h-9l-6 4v-4H3z" fill="#fff6da"/><path d="M7 10h.1m4.8 0h.2m4.8 0h.2" stroke-width="2.8"/>',next:'<path d="m8 4 8 8-8 8" stroke-width="3"/>'},an=n=>'<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" fill="none" aria-hidden="true">'+P1[n]+"</svg>";function L1(){document.querySelectorAll("[data-i]").forEach(n=>n.innerHTML=an(n.dataset.i))}const U1=""+new URL("garden-Bz2cW7Rr.mp3",import.meta.url).href,ie=n=>document.getElementById(n),Pe=(n,t)=>ie(n).hidden=!t,pn=(n,t)=>ie(n).textContent=t,Ie=(n,t)=>ie(n).addEventListener("click",t),ir=new Audio(U1);ir.loop=!0;ir.volume=.38;const Rh="heart-recall-v2";let Zi={};try{Zi=JSON.parse(localStorage.getItem(Rh))||{}}catch{}let In=b1(Zi.draft)?Zi.draft:null,oi=new Set(Array.isArray(Zi.found)?Zi.found.filter(n=>Number.isInteger(n)&&n>=0&&n<=3):[]),ai=Zi.sound!==!1,Rs=Zi.quality!==!1,ne=null,yn,Ll,Ch=0,Ga=!1,Ph=!1;const Fe=ie("panel");function Mo(){try{localStorage.setItem(Rh,JSON.stringify({draft:In,found:[...oi],sound:ai,quality:Rs}))}catch{Ph=!0}}function sr(){ne&&ne.stage!=="end"&&(In={...ne,answers:ne.answers.slice(),location:ne.stage==="walk"?yn.save():null},Mo())}function Qi(n,t=2250){clearTimeout(Ll),pn("toast",n),ie("toast").classList.toggle("on",!!n),n&&(Ll=setTimeout(()=>Qi(""),t))}function yo(){ie("sound").innerHTML=an(ai?"sound":"muted"),ie("sound").title=ai?"关闭音乐":"打开音乐",ie("sound").setAttribute("aria-pressed",String(ai)),ai&&!document.hidden&&Ga?ir.paused&&ir.play().catch(()=>{}):ir.pause()}function Lh(){ai=!ai,Ga=!0,yo(),Mo()}function Gs(n,t){yn.pause(!0),Fe.querySelector("h2").textContent=n,ie("content").replaceChildren();for(const e of t)typeof e=="string"?ie("content").insertAdjacentHTML("beforeend",e):ie("content").append(e);Fe.open||Fe.showModal(),Fe.scrollTop=0,ie("close").focus({preventScroll:!0})}function Nn(){Fe.close(),yn.pause(!1)}Fe.addEventListener("cancel",n=>{n.preventDefault(),Nn()});Fe.addEventListener("click",n=>{if(n.target===Fe){const{top:t,bottom:e,left:i,right:s}=Fe.getBoundingClientRect();(n.clientX<i||n.clientX>s||n.clientY<t||n.clientY>e)&&Nn()}});function Ke(n,t,e=""){const i=document.createElement("button");return i.innerHTML=n,i.className=e,i.onclick=t,i}function Hi(n,...t){const e=document.createElement("div");return e.className=n,e.append(...t),e}function Uh(){Gs("庭院漫游指南",["<article><h3>"+an("pin")+"找到天王</h3>跟着爱心走近天王，等她停下再互动。点爱心或上方地名可转向她。每次聊完，她都会换个地方等你。</article>","<article><h3>"+an("play")+"电脑与手机</h3>电脑用 <b>WASD</b> 或方向键移动，按住 <b>Shift</b> 跑步。拖动转向，滚轮调远近，<b>E</b> 互动，<b>F</b> 找人，<b>Q</b> 摆姿势。<br>手机用左下摇杆，推到底奔跑。右侧滑动转向，点「互动」对话。</article>","<article><h3>"+an("undo")+"一次心动撤回</h3>每局能重选一次。最后一句说出口后，点「查看结局」之前还能反悔。好感度和精神污染共同决定四种结局。</article>",Hi("actions",Ke("知道了",Nn,"main"))])}function D1(){Gs("角色档案",["<article><h3>"+an("heart")+"刀疤男 · 23 岁</h3>王国见习邮差，负责把信送到，顺便把自己也送到。每次碰壁先整理领巾，声称是墙主动靠近的。<small>口头禅　「我没迷路。我在等你来指路。」</small></article>","<article><h3>"+an("crown")+"哥布林天王5.0 · 25 岁</h3>掌管樱花庭院的女王。拒绝过四次王室相亲，刚更新了第五版择偶标准。表情管理满分，耳朵保密性为零。<small>未公开条款　「来信的人最好亲自送。」</small></article>",Hi("actions",Ke("收起档案",Nn))])}function I1(){Gs("结局图鉴　"+oi.size+" / 4",xo.map((n,t)=>"<article><h3>"+an(oi.has(t)?["heart","crown","book","ghost"][t]:"star")+(oi.has(t)?n.name:n.kind+"结局 · 未解锁")+"</h3>"+(oi.has(t)?n.body:"<small>"+n.hint+"</small>")+"</article>"))}function oo(){Gs("游戏设置",[Hi("row","背景音乐",Ke(ai?"已开启":"已关闭",()=>{Lh(),oo()})),Hi("row","画质",Ke(Rs?"高清 · 开启阴影":"流畅 · 关闭阴影",()=>{Rs=!Rs,yn.quality(Rs),Mo(),oo()})),"<article><small>"+(Ph?"浏览器限制了本地存档，本次游玩仍可继续。":"剧情和已解锁结局保存在当前浏览器。")+" 如果画面卡顿，可以切换到流畅模式。</small></article>",Hi("actions",Ke("完成",Nn,"main"))])}function Ul(){Gs("暂停一下",[Hi("stack",Ke("继续游戏",Nn,"main"),Ke("玩法说明",Uh),Ke("游戏设置",oo),Ke("保存并回主菜单",()=>{sr(),Nn(),Ha()}))])}function Ha(){ne=null,Qi(""),yn.change(null),Pe("menu",!0),Pe("tools",!0),Pe("stats",!1),Pe("pause",!1),Pe("walk",!1),Pe("dialog",!1),Pe("ending",!1),Pe("resume",!!In),ie("start").classList.toggle("main",!In),ie("start").innerHTML=an("heart")+(In?"重新开始":"开始游戏"),pn("count",oi.size+"/4")}function Yr(n){Fe.open&&Nn(),ne=n?E1():{...In,answers:In.answers.slice()},Ga=!0,yo(),gr(n?null:ne.location||!0),n&&Qi(matchMedia("(pointer:coarse)").matches?"左手推摇杆，右手滑动转向，靠近天王再互动":"走到爱心下方，靠近天王按 E 互动",2900)}function Dl(){if(!(ne?.stage!=="walk"||Fe.open)){if(!yn.canTalk()){yn.straighten(),Qi(yn.moving()?"她在前面等你，跟上去吧！":"再靠近一点，她可不想隔空喊话。",1600);return}ne.stage="ask",gr()}}function Dh(n){!ne||Fe.open||!T1(ne,n)||(gr(),Ch=performance.now()+410)}function Ih(){!ne||Fe.open||performance.now()<Ch||!A1(ne)||gr()}function Il(){!ne||Fe.open||!w1(ne)||(gr(),Qi("「你撤回了，本王又没失忆。」",2e3))}function N1(){const n=Ba(ne.answers);for(const[t,e]of[["aff",n.affection],["chaos",n.chaos]])pn(t+"Text",e),ie(t).style.width=e+"%";return Pe("back",!!ne.answers.length&&!ne.used),n}function gr(n){Qi(""),document.activeElement instanceof HTMLElement&&document.activeElement.blur();const{answers:t,stage:e}=ne,i=t.length-+(e==="reply"||e==="end"),s=Yi[i],r=N1();if(yn.change(ne,n),Pe("menu",!1),Pe("stats",e!=="end"),Pe("walk",e==="walk"),Pe("dialog",e==="ask"||e==="reply"),Pe("ending",e==="end"),Pe("pause",e!=="end"),e==="walk")pn("task",s.place+" · 找到天王"),pn("rounds",i+1+" / 5"),ie("interact").classList.remove("near"),Fh(!0);else if(e==="end"){const o=Oa(r.affection,r.chaos),a=xo[o];pn("endType",a.kind+"结局"+(oi.has(o)?"":" · 新解锁")),pn("endName",a.name),pn("story",a.body),pn("endStats","好感度 "+r.affection+"　·　精神污染 "+r.chaos),oi.add(o),In=null,Mo()}else{const o=e==="ask";pn("who","哥布林天王5.0"),pn("chapter","第 "+(i+1)+" 幕　·　"+s.title);const a=s.opts[t[i]],c=Ba(t.slice(0,-1));pn("line",o?s.ask:a[3]);const l=h=>h>0?"+"+h:String(h);ie("changes").innerHTML=o?"":"<b>"+an("heart")+"好感度 "+l(r.affection-c.affection)+"</b><b>"+an("ghost")+"精神污染 "+l(r.chaos-c.chaos)+"</b>",ie("choices").replaceChildren(...o?s.opts.map(([h],f)=>Ke("<b>"+(f+1)+"</b>"+h,()=>Dh(f))):[Ke((i===4?"查看结局":"去"+Yi[i+1].place)+an("next"),Ih,"main")])}sr()}let Nh=!1;function Fh(n){Nh=n,ie("pin").classList.toggle("off",n),ie("pin").firstElementChild.innerHTML=an(n?"next":"heart")}function F1(n,t,e,i,s,r){const o=ie("pin");n===Nh&&Fh(!n),o.style.left=t+"px",o.style.top=e+"px",o.style.setProperty("--arrow",n||r>=0?"0deg":"180deg");const a=!s&&i<2.12;o.lastElementChild.textContent=a?"天王":i.toFixed(1)+" m",ie("interact").classList.toggle("near",a)}function O1(){Ie("start",()=>{In?Gs("重新开始？",["<p>这会替换当前进度。已经解锁的结局会保留。</p>",Hi("actions",Ke("先等等",Nn),Ke("重新开始",()=>Yr(!0),"main"))]):Yr(!0)}),Ie("resume",()=>{In&&Yr(!1)}),Ie("profiles",D1),Ie("gallery",I1),Ie("settings",oo),Ie("sound",Lh),Ie("pause",Ul),Ie("close",Nn),Ie("help",Uh),Ie("back",Il),Ie("interact",Dl),Ie("pin",yn.straighten),Ie("quest",yn.straighten),Ie("again",()=>Yr(!0)),Ie("home",Ha),Pe("full",!!document.fullscreenEnabled),Ie("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Qi("当前窗口不支持全屏")}}),addEventListener("keydown",n=>{if(n.repeat||Fe.open||!ne||n.ctrlKey||n.altKey||n.metaKey)return;const t=n.key.toLowerCase();t==="escape"&&ne.stage!=="end"?(n.preventDefault(),Ul()):t==="e"&&ne.stage==="walk"?Dl():t==="r"?Il():t>="1"&&t<="3"&&t.length===1&&ne.stage==="ask"?Dh(+t-1):(t==="enter"||t===" "||t==="e")&&ne.stage==="reply"&&document.activeElement.tagName!=="BUTTON"&&(n.preventDefault(),Ih())}),addEventListener("pagehide",sr),document.addEventListener("visibilitychange",()=>{document.hidden&&sr(),yo()}),setInterval(()=>{ne?.stage==="walk"&&!Fe.open&&sr()},2500)}L1();try{yn=C1({root:ie("game"),marker:F1,stick:ie("joystick"),stickPad:ie("joystick").firstElementChild,quality:Rs}),O1(),Ha(),yo(),requestAnimationFrame(()=>Pe("loading",!1))}catch(n){console.error(n),ie("loading").innerHTML="<b>庭院没能打开</b><p>请在支持 WebGL 的浏览器中启用硬件加速。</p>",ie("loading").append(Ke("重新载入",()=>location.reload()))}
