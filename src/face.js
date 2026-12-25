import * as THREE from 'three'
import boy from './rig/suitor.json'
import queen from './rig/regent.json'
import cage from './rig/cage.json'
import suitorMap from './rig/suitor.webp'
import regentMap from './rig/regent.webp'

// Both skins are projected once at authoring time. The game only needs two
// small material atlases and two fitted meshes in local millimetres.
const {min,max,sin,cos,exp,abs,PI,pow}=Math
const sat=x=>min(1,max(0,x))
const bell=x=>exp(-x*x)
const mix=(a,b,t)=>a+(b-a)*t
const maps=[]
export const skinsReady=Promise.all([suitorMap,regentMap].map(async (url,i)=>{
  const map=await new THREE.TextureLoader().loadAsync(url)
  map.colorSpace=THREE.SRGBColorSpace
  map.anisotropy=4
  maps[i]=map
  return map
}))
const {outline,eye1,eye2,mouth}=cage

// Extend each jaw and forehead into a closed skull. The first row continues
// the tangent of the face. Lower rings curve under the chin into the neck.
function skull(points,tri,weights){
  const N=outline.length
  let prev=outline
  for(let j=0;j<9;j++){
    const row=[]
    for(let i=0;i<N;i++){
      const [x,y,z]=points[outline[i]],angle=i*2*PI/N
      const high=sat((y+22)/156),low=sat((-y-91)/205)
      const side=abs(sin(angle))
      const x1=x*(1.026+.102*high)
      const y1=y+high*(47+9*side)-low*2
      const z1=z-13-28*side
      const x2=x*(1.014+.126*high+.06*low)
      const y2=y+high*82+low*(26+35*side)
      const z2=z*.48-48-27*side
      let p
      if(j===0)p=[mix(x,x1,.48),mix(y,y1,.46),mix(z,z1,.38)]
      else if(j===1)p=[x1,y1,z1]
      else if(j===2)p=[x2,y2,z2]
      else{
        const f=(j-2)/7,a=f*PI*.5,k=cos(a),d=sin(a)
        p=[x2*k,mix(y2,7,1-k)+low*62*k*d,mix(z2,-209,d)]
      }
      row.push(points.length)
      points.push(p)
      weights.push(weights[outline[i]]*(j===0?.58:j===1?.15:0))
    }
    for(let i=0;i<N;i++){
      const n=(i+1)%N
      tri.push(prev[i],prev[n],row[i],row[i],prev[n],row[n])
    }
    prev=row
  }
  const end=points.length
  points.push([0,7,-209]);weights.push(0)
  for(let i=0;i<N;i++)tri.push(prev[i],prev[(i+1)%N],end)
}

// One level of smooth subdivision. Cache the stencils, so all expressions
// share identical, watertight topology even at the lids and lip corners.
function refine(points,tri,weights,source){
  const edges=new Map(),splits=[],index=[],N=points.length
  function split(a,b,c){
    const key=min(a,b)*N+max(a,b)
    if(edges.has(key)){
      const i=edges.get(key)
      splits[i][3]=c
      return N+i
    }
    const i=splits.length
    splits.push([a,b,c,c])
    edges.set(key,i)
    return N+i
  }
  for(let i=0;i<tri.length;i+=3){
    const a=tri[i],b=tri[i+1],c=tri[i+2]
    const ab=split(a,b,c),bc=split(b,c,a),ca=split(c,a,b)
    index.push(a,ab,ca, ab,b,bc, ca,bc,c, ab,bc,ca)
  }
  for(const edge of splits){
    const [a,b]=edge
    const p=points[a],q=points[b]
    const m=p.map((s,i)=>(s+q[i])/2)
    const [x,y]=m
    const edgeLength=Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])
    edge.push(min(.075,edgeLength*.00155)*(abs(x)<140&&y>-240&&y<45?.36:1))
    points.push(m)
    source.push(source[a].map((s,i)=>(s+source[b][i])*.5))
    weights.push((weights[a]+weights[b])/2)
  }
  const coords=new Float32Array(points.flat())
  function update(){
    for(let i=0;i<splits.length;i++){
      const e=splits[i],a=e[0]*3,b=e[1]*3,c=e[2]*3,d=e[3]*3,k=e[4]
      for(let j=0;j<3;j++){
        coords[(i+N)*3+j]=(coords[a+j]+coords[b+j])*(.5-k)+(coords[c+j]+coords[d+j])*k
      }
    }
  }
  update()
  return {coords,index,update}
}

function skin(girl){
  // A wrapped key preserves the camera tones through a full turn. Diffuse
  // warmth under the cheeks and a grazing highlight keep a soft skin response.
  return new THREE.ShaderMaterial({
    side:THREE.DoubleSide,
    uniforms:{
      atlas:{value:maps[+girl]},skinTone:{value:new THREE.Color(girl?0xc47c5d:0xc99477)},
      blush:{value:0},ready:{value:maps[+girl]?1:0}
    },
    vertexShader:`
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
      }`,
    fragmentShader:`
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
      }`
  })
}

// These weights are evaluated in head space. Lids, jaw, canthi, cheek fat,
// and brows have different pivots. Texture coordinates stay attached to skin.
export function face(parent,girl) {
  const rest=girl?queen:boy
  const points=rest.map(v=>v.slice()),tri=cage.tri.slice()
  const weights=points.map(([x,y])=>sat((198-abs(x))/40)*sat((312+y)/31)*sat((164-y)/55))
  skull(points,tri,weights)
  // The first ring wraps around the face boundary. Project pigment from the
  // last skin row here, never from the empty space at the edge of the atlas.
  const source=points.map((v,i)=>i<rest.length?v:rest[outline[(i-rest.length)%outline.length]])
  const smooth=refine(points,tri,weights,source)
  const geo=new THREE.BufferGeometry(),pos=new THREE.BufferAttribute(smooth.coords,3)
  const uv=[],pigment=[]
  for(let i=0;i<points.length;i++){
    const [x,y]=points[i]
    const [u,v]=source[i]
    uv.push((255.5+u*(1.06+.12*(u/200)**2))/512,1-(180.5-v*.995)/512)
    pigment.push(weights[i],bell((abs(x)-122)/59)*bell((y+89)/45))
  }
  pos.setUsage(THREE.DynamicDrawUsage)
  geo.setAttribute('position',pos)
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
  geo.setAttribute('pigment',new THREE.Float32BufferAttribute(pigment,2))
  geo.setIndex(smooth.index)
  geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,-22,15),362)
  const mat=skin(girl)
  if(!maps[+girl])skinsReady.then(()=>{mat.uniforms.atlas.value=maps[+girl];mat.uniforms.ready.value=1})
  const head=new THREE.Mesh(geo,mat)
  head.name='Facial rig'
  head.castShadow=true
  parent.add(head)
  const lid=new Float32Array(rest.length)
  for(const [a,b] of [eye1,eye2])for(let j=1;j<a.length-1;j++){
    const gap=rest[a[j]][1]-rest[b[j]][1]
    lid[a[j]]=gap*.68;lid[b[j]]=-gap*.32
  }
  const mouthDelta=new Float32Array(rest.length)
  for(let j=1;j<mouth[0].length-1;j++){
    const a=mouth[0][j],b=mouth[1][j]
    mouthDelta[a]=(rest[b][1]-rest[a][1])*.43
    mouthDelta[b]=(rest[a][1]-rest[b][1])*.57
  }
  // Roll both lips inward while closing the jaw, with a gentler falloff at
  // the outer vermilion. This keeps the teeth from stretching into the lip.
  if(girl){
    for(const [band,f] of [
      [[183,42,41,38,12,268,271,272,407],-.39],
      [[184,74,73,72,11,302,303,304,408],-.34],
      [[185,40,39,37,0,267,269,270,409],-.28],
      [[96,89,179,86,15,316,403,319,325],.52],
      [[77,90,180,85,16,315,404,320,307],.44],
      [[146,91,181,84,17,314,405,321,375],.35]
    ])band.forEach((id,i)=>{
      const gap=rest[mouth[0][i+1]][1]-rest[mouth[1][i+1]][1]
      mouthDelta[id]=f*gap
    })
  }
  const zones=rest.map(([x,y,z],i)=>{
    const ax=abs(x),s=x>0?1:-1
    const jaw=bell(x/148)*sat((-y-152)/85)*sat((z-80)/65)
    const lip=bell(pow(x/(girl?105:66),2))*bell((y-(girl?-181:-195))/41)
    const corners=bell((ax-(girl?101:55))/(girl?42:33))*bell((y+(girl?159:194))/37)
    const cheek=bell((ax-118)/59)*bell((y+105)/54)
    const brow=bell((ax-91)/64)*bell((y-55)/27)
    const orbit=bell((ax-88)/36)*bell(y/14)
    return {jaw,lip,corners,cheek,brow,orbit,s}
  })
  let old=''
  return p=>{
    const key=Object.values(p).map(n=>Math.round(n*55)).join(',')
    if(key===old)return
    old=key
    const {shock,smug,shy,laugh,happy,sad,cold,talk,pout,evil,flick,wink,blink}=p
    const grin=sat(.43*happy+.83*evil+.58*laugh)
    const close=girl?sat(.31+.54*cold+.36*shy+.28*sad-.31*grin-.32*talk-.26*shock):0
    const open=shock*.85+talk*.62+laugh*.46
    mat.uniforms.blush.value=.32*shy+.12*happy
    for(let i=0;i<rest.length;i++){
      const [x,y,z]=rest[i]
      const {s,jaw,lip,corners,cheek,brow,orbit}=zones[i]
      const squint=sat(blink+wink*(s>0?1:0)+.73*laugh+.21*shy+.1*smug+.06*evil)
      const smirk=s>0?smug:-.19*smug
      const lift=grin*(s>0?.49:1)
      const expression=lift+smirk
      const browY=14*shock+s*10*flick+(s>0?17:-4)*smug+evil*s*8+sad*(91-abs(x))*.26-6*cold
      const dx=s*cheek*grin*2.8+corners*s*(6*expression-6*cold-6*close)-lip*x*(.19*pout+.12*shock)+orbit*p.look*.22
      const dy=lid[i]*(shock*.71-squint)+brow*browY+cheek*(grin*7+smirk*5)+
        corners*(15*smirk+9*lift-11*close-8*sad-3*shy)-jaw*open*14+
        mouthDelta[i]*close-lip*(3*pout+1.8*talk)
      const dz=cheek*(3*expression+3*grin)+lip*(18*pout+6*shock)-corners*5*expression-jaw*open*4
      pos.setXYZ(i,x+dx,y+dy,z+dz)
    }
    smooth.update()
    pos.needsUpdate=true
    geo.computeVertexNormals()
  }
}
