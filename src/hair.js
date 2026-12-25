import * as THREE from 'three'

// The hair shares one indexed mesh and one material per head. All coordinates
// are in millimetres with the eyes on y=0 and the face towards positive Z.
const {PI, sin, cos, pow, abs, max, min, exp, acos} = Math
const tau=2*PI
const clamp=x=>min(1,max(0,x))
const mix=(a,b,t)=>a+(b-a)*t
const bell=x=>exp(-x*x)
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const V=(x,y,z)=>new THREE.Vector3(x,y,z)
const color=hex=>new THREE.Color(hex)
function generator(seed) {
  return ()=> (seed=seed*16807%2147483647)/2147483647
}

// Three bands in a shared, procedural atlas. Solid hair for the volumes,
// sparse tips along the perimeter and individual tufts for the flyaways.
// The origin of each band is at the root. The long axis runs vertically.
const bands=[[2,472],[480,746],[754,1021]]
let atlas
function fibres(){
  if(atlas)return atlas
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=1024
  const c=canvas.getContext('2d')
  const random=generator(7919)
  c.lineCap='round'
  for(let band=0;band<bands.length;band++) {
    const [left,right]=bands[band], width=right-left
    c.save()
    c.beginPath()
    c.rect(left-1,0,width+3,1024);c.clip()
    if(band===0) {
      c.fillStyle='#1a1819';c.fillRect(left-2,0,width+4,1024)
    }else if(band===1) {
      const roots=c.createLinearGradient(0,0,0,1024)
      roots.addColorStop(0,'#261b1700');roots.addColorStop(.06,'#251b1740')
      roots.addColorStop(.155,'#151113');roots.addColorStop(1,'#151416')
      c.fillStyle=roots;c.fillRect(left,0,width,1024)
    }
    const count=band===0?2200:band===1?710:148
    for(let i=0;i<count;i++) {
      const group=band===2
      const f=random()
      const x=left+width*f
      const thick=group?1.3+random()*2:.44+random()*1.04
      const wave=(random()-.5)*(group?59:12)
      const y=band===0?-50:band===1?43+random()*67:-10
      const end=group?890+random()*134:1100
      const glint=random()
      const value=glint<.26?6:glint<.91?16+random()*21:45+random()*30
      const light=value>40
      const strand='rgb('+Math.round(value*(light ? .93 : 1.02))+','+Math.round(value)+','+Math.round(value*1.08)+')'
      const extent=group ? .65 : .3
      c.globalAlpha=group ? .75+random()*.22 : .21+random()*.65
      c.strokeStyle=strand
      c.lineWidth=thick
      c.beginPath()
      c.moveTo(x,y)
      c.bezierCurveTo(x+wave,y+330,x-wave*.3,end-300,x+wave*extent,end)
      c.stroke()
      if(light) {
        const highlight=90+random()*720
        c.globalAlpha=.11+random()*.22
        c.lineWidth=thick*.67
        c.strokeStyle='#c9cec9'
        c.beginPath();c.moveTo(x+wave*.2,highlight)
        c.lineTo(x+wave*.25,highlight+18+random()*135)
        c.stroke()
      }
    }
    if(band===2) {
      c.globalCompositeOperation='destination-in'
      c.globalAlpha=1
      const fade=c.createLinearGradient(0,0,0,1024)
      for(const [t,a] of [[0,0],[.12,.66],[.25,1],[.69,.93],[.93,.46],[1,0]])fade.addColorStop(t,'rgba(0,0,0,'+a+')')
      c.fillStyle=fade;c.fillRect(left-1,0,width+3,1024)
      const edge=c.createLinearGradient(left,0,right,0)
      for(const [t,a] of [[0,0],[.18,.82],[.48,1],[.84,.82],[1,0]])edge.addColorStop(t,'rgba(0,0,0,'+a+')')
      c.fillStyle=edge;c.fillRect(left-1,0,width+3,1024)
    }
    c.restore()
  }
  atlas=new THREE.CanvasTexture(canvas)
  atlas.colorSpace=THREE.SRGBColorSpace
  atlas.anisotropy=2
  atlas.name='Combed hair'
  return atlas
}

function lock(grid,points,width,depth,k,under=false) {
  const curve=new THREE.CatmullRomCurve3(points.map(a=>V(...a)))
  const m=under?12:15, n=under?7:10
  const rows=[]
  let prev
  for(let i=0;i<=m;i++) {
    const t=i/m, p=curve.getPoint(t), tangent=curve.getTangent(t)
    const across=tangent.clone().cross(p.clone().sub(V(0,8,-12))).normalize()
    if(prev&&across.dot(prev)<0)across.negate()
    prev=across.clone()
    const up=across.clone().cross(tangent).normalize()
    const f=pow(max(.0001,sin(PI*pow(t,.78))),.63)
    rows.push([p,across.multiplyScalar(width*f),up.multiplyScalar(depth*f)])
  }
  const crest=.42+.087*sin(k*3.07)
  grid(n,m,(u,t)=>{
    const [p,s,b]=rows[Math.round(t*m)]
    const phi=tau*u
    return p.clone().addScaledVector(s,sin(phi)).addScaledVector(b,cos(phi))
  },(u,t)=>{
    const top=clamp(cos(tau*u)),y=t-crest-.06*sin(tau*u)
    const shine=.59*bell(y/.21)+.54*bell((y-.04)/.08)+.14*sin(k*2.8)
    return color(0xf8f6fc).multiplyScalar((under ? .61 : .83)*(.45+top*(.56+shine)))
  },0,k*.18)
}

// Tapered strips follow the guide on the surface, with a few separating at
// the tip. Constant orientation in the local normal frame avoids ribbon flips.
function tuft(grid,points,w,seed) {
  const curve=new THREE.CatmullRomCurve3(points.map(a=>V(...a)))
  const m=points.length*2+1
  const rows=[]
  let prev
  for(let j=0;j<=m;j++) {
    const t=j/m,p=curve.getPoint(t)
    const dir=curve.getTangent(t).cross(p.clone().sub(V(0,6,-22))).normalize()
    if(prev&&dir.dot(prev)<0)dir.negate()
    prev=dir.clone()
    const span=w*(.46+.74*sin(PI*t))*(1-.88*t*t)
    rows.push([p,dir.multiplyScalar(span)])
  }
  grid(1,m,(u,t)=>{
    const [p,d]=rows[Math.round(t*m)]
    return p.clone().addScaledVector(d,2*u-1)
  },(_,t)=>color(0xfbf7ee).multiplyScalar(.83+.35*bell((t-.46)/.15)),2,seed)
}

// Low, overlapping sheets carry the main body of the parted hair. Guide
// positions are independent on either side of the part to avoid symmetry.
const quiff=[
  [[[-57,241,-8],[-117,218,-25],[-162,166,-56],[-175,119,-87]],45,18],
  [[[-103,236,41],[-130,214,57],[-162,181,38],[-190,124,-24]],39,18],
  [[[-111,136,146],[-135,166,145],[-153,181,102],[-158,183,19],[-151,159,-82]],39,22],
  [[[-139,113,147],[-130,148,165],[-106,178,155],[-68,214,127],[-51,219,93]],22,15],
  [[[-117,139,155],[-153,147,145],[-181,126,116],[-200,59,92]],23,15],
  [[[-122,146,103],[-84,227,70],[8,262,5],[114,230,-62],[176,152,-108]],62,26],
  [[[-118,158,116],[-61,233,113],[55,244,69],[146,201,18],[215,93,-46]],66,23],
  [[[-115,157,118],[-74,211,144],[40,230,114],[164,170,81],[221,76,-4]],58,20],
  [[[-120,144,123],[-83,193,166],[25,206,156],[158,164,100],[216,66,13]],50,19],
  [[[-124,124,126],[-88,176,161],[8,186,176],[125,164,130],[205,79,68]],37,15],
  [[[-126,115,123],[-93,158,161],[6,170,181],[117,153,143],[188,95,105]],23,10],
  [[[-127,112,125],[-100,150,160],[-21,167,179],[85,160,152],[144,134,132]],13,8],
  [[[-124,176,52],[-154,185,72],[-203,130,42],[-219,40,-17]],48,21],
  [[[-114,166,100],[-150,165,110],[-190,120,91],[-213,40,33]],40,18],
  [[[-119,149,133],[-150,146,137],[-183,96,112],[-200,19,69]],26,10],
  [[[-124,127,133],[-147,130,137],[-170,95,120],[-188,42,101]],15,8]
]
const fringe=[
  [[[81,181,82],[27,208,116],[-83,183,135],[-173,120,98],[-214,48,36]],47,16],
  [[[87,166,105],[47,187,142],[-52,172,163],[-154,117,120],[-204,46,74]],40,16],
  [[[86,162,119],[32,168,167],[-53,156,178],[-140,107,147],[-183,38,105]],30,12],
  [[[84,160,130],[49,159,163],[-40,151,180],[-136,105,151],[-178,51,123]],19,10],
  [[[87,165,113],[131,172,112],[181,116,90],[215,32,28]],40,17],
  [[[82,164,128],[113,153,147],[171,96,112],[197,15,77]],29,13],
  [[[76,163,133],[101,141,151],[146,109,135],[179,54,116]],14,8]
]

const boySilhouette=[
  [[-130,136,148],[-133,170,164],[-115,197,147],[-65,228,134]],
  [[-123,132,149],[-154,161,152],[-191,115,119],[-212,54,61]],
  [[-123,123,128],[-102,190,164],[16,211,170],[137,172,133],[205,96,75]],
  [[-118,140,142],[-88,201,168],[22,229,136],[152,198,66],[214,115,8]],
  [[-121,149,105],[-89,236,127],[36,259,96],[156,209,64],[209,139,18]],
  [[-119,162,77],[-72,242,82],[25,273,40],[176,193,7]],
  [[-122,134,127],[-165,173,115],[-211,114,80],[-228,37,18]],
  [[-129,136,135],[-162,142,144],[-205,69,107],[-216,25,62]],
  [[-126,114,131],[-93,158,175],[-18,161,187],[91,160,170],[156,126,125]],
  [[-131,128,119],[-84,150,166],[-4,160,189],[71,154,172]],
  [[31,164,179],[120,143,161],[178,108,113],[209,24,71]]
]
const girlSilhouette=[
  [[90,154,137],[35,154,179],[-55,146,190],[-152,90,157],[-189,23,101]],
  [[74,157,137],[17,148,184],[-50,143,188],[-133,107,163],[-164,60,128]],
  [[63,156,141],[3,144,184],[-64,133,190],[-141,90,149]],
  [[65,153,146],[19,141,180],[-56,125,187],[-123,76,144]],
  [[81,161,117],[39,177,168],[-71,166,181],[-173,121,124],[-215,28,63]],
  [[77,161,132],[106,149,165],[157,93,147],[192,27,98]],
  [[81,161,141],[96,138,165],[140,106,155],[175,58,126]],
  [[73,159,149],[84,139,168],[114,112,166],[159,81,143]],
  [[75,164,127],[141,156,143],[194,103,110],[218,42,46]],
  [[61,164,141],[32,157,163],[4,141,174],[-68,135,176]]
]

export function hair(girl,parent,Sculpt) {
  const mass=new Sculpt(),uv=[], random=generator(girl?12321:1232)
  function grid(n,m,point,shade,band=0,k=0) {
    mass.grid(n,m,(u,v)=>{
      const p=point(u,v)
      if(!girl){
        const lift=smooth((p.y+8)/145)
        p.x*=1+.063*smooth((p.y+54)/156)
        p.y+=lift*(25+5*smooth((p.y-122)/115))
        p.z-=lift*5
      }
      return p
    },shade)
    const [left,right]=bands[band]
    const offset=band===0?(.08+.025*sin(k)):.01
    for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
      const rep=10
      const v=j/m, s=band===1?1-abs((i*rep/n)%2-1):i/n
      const t=mix(offset,1-offset,s)
      uv.push(mix(left,right,t)/1024,1-v)
    }
  }
  function hairline(a) {
    const d=abs(a), part=girl ? .48 : -.63
    const front=151-24*pow(d,1.58)-4*bell(a/.23)
    const temple=smooth((d-.64)/.67)
    const side=mix(front,girl?-76:-38,temple)
    return side-(girl?144:181)*pow(smooth((d-1.41)/1.29),.315)
      +5*bell((a-part)/.16)+2.6*sin(a*19)+1.6*sin(a*47)
  }
  // Feather the short hairs onto the forehead before the main scalp lifts
  // away from it. The raised corners form the two small temple recesses.
  function coat(a,t){
    const start=hairline(a)
    const beta=mix(acos((start-16)/250),0,t)
    const y=16+250*cos(beta), volume=bell((cos(beta)-.55)/.29)
    const root=(1-smooth(t/.16))*clamp(cos(a)*1.4)
    const x=sin(beta)*(218+6*volume-6*root)
    const z=sin(beta)*(222+15*volume-17*root)
    const volumeX=girl?0:bell((a+.92)/.65)*bell((y-186)/44)
    const nape=bell((y+176)/79)*smooth((-cos(a)+.06)/.6)
    return V(sin(a)*(x+21*volumeX+23*nape),y,-12+cos(a)*(z+36*volumeX+20*nape))
  }
  grid(110,17,(u,t)=>coat((u-.5)*tau,t),
    (u,t)=>color(0xe6ded8).multiplyScalar(.7+.23*bell((t-.45)/.22)),1)
  for(let i=0;i<16;i++) {
    const a=1.26+i*(tau-2.52)/15
    const at=(r,y,da=0)=>[sin(a+da)*r,y,-13+cos(a+da)*r]
    const offset=cos(i*3.5)*9,nape=pow(clamp(-cos(a)*1.17),.49)
    const bend=girl?-.27:.31
    const path=[at(55,254,bend*2),at(186,166,bend),at(223,49,bend*.19),
      at(202,-43-78*nape+offset,-bend*.18),at(119-21*nape,-78-142*nape+offset,-bend*.43)]
    lock(grid,path,41+(i%3)*3,9+i%3,i,true)
  }
  for(const s of [-1,1]){
    const tip=girl?-54:-18
    lock(grid,[[s*139,138,111],[s*182,104,108],[s*197,31,88],[s*201,tip,57]],32,14,3)
    lock(grid,[[s*146,122,124],[s*175,87,121],[s*189,27,104],[s*188,tip+3,91]],18,8,2)
    for(let i=0;i<13;i++){
      const f=random(), dy=18*random()
      tuft(grid,[[s*(124+24*f),131,128],[s*(166+21*f),95,135-27*f],
        [s*(184+28*f),19+dy,117-41*f],[s*(190+17*f),tip-dy,92-32*f]],2.5+random()*4,i)
    }
  }
  for(const [i,[path,width,depth]] of (girl?fringe:quiff).entries())lock(grid,path,width,depth,i)
  for(const [i,path] of (girl?girlSilhouette:boySilhouette).entries()) {
    for(let j=0;j<8;j++){
      const drift=19*(random()-.5), rise=16*(random()-.5)
      const points=path.map(([x,y,z])=>[x+drift+5*random(),y+rise+6*random(),z+9*random()-5])
      tuft(grid,points,j<2?5:1.4+random()*3,i)
    }
  }
  // The roots are finest by the temples. Small angles separate the new
  // growth from the longer strands as they turn towards the part.
  for(let i=0;i<56;i++){
    const a=mix(-1.29,1.29,(i+random())/56)
    const side=a<(girl ? .52 : -.66)?-1:1
    const d=(.08+.14*random())*side
    const start=coat(a,.023+random()*.033)
    const mid=coat(a+d*.32,.085)
    const high=coat(a+d,.192)
    const end=coat(a+d*1.6,.31)
    mid.z+=9*random()
    tuft(grid,[start,mid,high,end].map(p=>p.toArray()),1.8+2*random(),i)
  }
  const mesh=mass.build(parent,'Natural side part',new THREE.MeshStandardMaterial({
    vertexColors:true,map:fibres(),roughness:.68,metalness:0,
    alphaTest:.28,alphaToCoverage:true,side:THREE.DoubleSide
  }))
  mesh.geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
  return mesh
}

