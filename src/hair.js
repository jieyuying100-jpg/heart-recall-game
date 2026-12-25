import * as THREE from 'three'

// Millimetres, with the eye line at y=0 and the face in +Z.
const V=(...xyz)=>new THREE.Vector3(...xyz)
const {sin,cos,max,min,PI,pow,exp}=Math
const tau=2*PI
const sat=x=>max(0,min(1,x))
const mix=(a,b,x)=>a+(b-a)*x
const bell=x=>exp(-x*x)
const rgb=c=>new THREE.Color(c)

// The same hand-combed fibre pattern runs from root to tip of every lock.
// Seeded curves and mipmapping keep the thin streaks stable at a distance.
let fibres
function combTexture() {
  if(fibres)return fibres
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=512
  const c=canvas.getContext('2d')
  let seed=7849
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  c.fillStyle='#e1e3ea'
  c.fillRect(0,0,512,512)
  c.lineCap='round'
  for(let i=0;i<950;i++){
    const x=rand()*512, y=-80+rand()*430
    const bend=7+rand()*6
    const length=80+rand()*400
    const dark=rand()<.62
    c.strokeStyle=dark?'#18111e':'#fffaff'
    c.lineWidth=.8+rand()*(i<40?8:2.3)
    c.globalAlpha=dark ? .06+rand()*.22 : .14+rand()*.69
    c.beginPath()
    c.moveTo(x,y)
    c.bezierCurveTo(x+bend,y+length*.28,x-bend*.75,y+length*.6,x+3,y+length)
    c.stroke()
  }
  fibres=new THREE.CanvasTexture(canvas)
  fibres.wrapS=THREE.RepeatWrapping
  fibres.colorSpace=THREE.SRGBColorSpace
  fibres.anisotropy=2
  return fibres
}

function lock(grid,points,width,depth,k,subtle=false) {
  const path=new THREE.CatmullRomCurve3(points.map(p=>V(...p)))
  const fine=width<=6
  const n=fine?4:subtle?8:10, m=fine?10:subtle?12:15
  const frames=[]
  let prior
  for(let j=0;j<=m;j++) {
    const t=j/m
    const pt=path.getPoint(t), tangent=path.getTangent(t)
    let up=pt.clone().sub(V(0,6,-24)).normalize()
    const side=tangent.clone().cross(up).normalize()
    if(prior&&side.dot(prior)<0)side.negate()
    up=side.clone().cross(tangent).normalize()
    prior=side.clone()
    const r=pow(max(.00001,sin(PI*pow(t,.72))),fine ? .5 : .74)
    frames.push([pt,side.multiplyScalar(r*width),up.multiplyScalar(r*depth)])
  }
  const base=rgb(0x0b0b13)
  const light=rgb(subtle?0x2b3446:0x465172)
  grid(n,m,(u,v)=>{
    const [pt,s,b]=frames[Math.round(v*m)]
    return pt.clone().addScaledVector(s,sin(u*tau)).addScaledVector(b,cos(u*tau))
  },(u,v)=>{
    const l=max(0,cos(u*tau))
    const crest=.39+.067*cos(k*3.8)+.06*sin(u*tau)
    const sheen=.24*bell((v-crest)/.19)+.22*bell((v-crest-.056)/.081)
    return base.clone().lerp(light,.01+.025*(k%3)+l*(.14+sheen))
      .multiplyScalar(.58+.47*l+.18*sin(PI*v))
  },k)
}

// Each path is a centre line followed by the lock's broad and narrow radii.
// His front rises into a quiff from a deep side part. Hers is tucked at the
// temples, with the fringe sweeping diagonally under the rim of the crown.
const quiff=[
  [[[-119,133,127],[-89,212,94],[-24,254,52],[96,248,12],[164,186,-12]],52,27],
  [[[-125,160,74],[-89,228,48],[14,265,3],[127,226,-49],[179,166,-89]],67,23],
  [[[-109,164,113],[-62,239,119],[50,242,92],[160,185,52],[213,88,-15]],65,28],
  [[[-113,142,128],[-58,200,168],[57,205,157],[169,164,82],[211,55,27]],55,23],
  [[[-132,100,131],[-75,166,183],[38,177,183],[139,159,124],[208,72,74]],43,18],
  [[[-126,91,141],[-82,144,173],[7,151,191],[113,153,149],[172,101,126]],22,12],
  [[[-134,102,135],[-115,160,169],[-46,186,181],[39,186,179],[126,156,152]],13,10],
  [[[-127,141,97],[-177,163,71],[-213,113,39],[-219,49,6]],44,22],
  [[[-130,121,127],[-156,144,130],[-193,107,103],[-207,29,67]],32,17],
  [[[-119,120,131],[-153,120,134],[-173,75,125],[-188,44,114]],22,12],
  [[[-110,159,112],[-128,172,122],[-164,127,118],[-205,51,74]],32,15],
  [[[-109,168,129],[-93,214,125],[-17,254,81],[80,254,59],[139,228,28]],24,13],
  [[[-102,154,144],[-84,215,148],[31,229,127],[158,190,53],[221,115,-4]],22,12],
  [[[-112,118,144],[-70,169,186],[13,168,193],[86,171,171]],15,9],
]
const fringe=[
  [[[92,156,123],[51,178,161],[-16,182,169],[-93,168,163],[-165,109,128]],24,11],
  [[[69,158,137],[97,165,155],[143,145,129],[197,73,70]],23,11],
  [[[85,184,63],[32,216,116],[-80,167,162],[-165,109,121],[-206,51,39]],41,16],
  [[[85,181,72],[23,197,131],[-81,169,146],[-166,105,116],[-215,40,33]],50,20],
  [[[85,171,106],[32,168,165],[-80,146,172],[-162,86,138],[-193,29,85]],36,16],
  [[[95,165,113],[26,149,182],[-48,139,185],[-134,96,149],[-172,39,132]],27,12],
  [[[88,171,124],[21,139,181],[-70,119,189],[-152,58,146]],17,10],
  [[[64,170,135],[14,132,186],[-76,108,184],[-119,72,168]],10,6],
  [[[45,181,126],[37,150,177],[2,119,192],[-66,87,184]],11,7],
  [[[90,185,90],[133,165,118],[186,112,94],[211,48,36]],39,17],
  [[[79,174,127],[112,147,153],[167,91,130],[190,17,102]],30,13],
  [[[75,163,139],[100,132,164],[133,111,151],[166,60,126]],19,9],
  [[[68,157,151],[86,124,182],[128,84,161]],11,6],
  [[[88,174,113],[66,185,138],[-12,182,164],[-111,151,151],[-171,96,122]],20,11]
]
const boyWisps=[
  [[-129,109,132],[-94,138,174],[-43,136,199],[18,149,194],[91,150,178]],
  [[-132,111,121],[-103,152,158],[-82,157,180],[-44,154,192]],
  [[-95,196,80],[-50,244,78],[21,284,56],[105,259,28]],
  [[-116,126,142],[-97,191,158],[-36,220,165],[38,218,162],[106,195,148]],
  [[-110,158,137],[-71,220,153],[24,234,142],[136,215,101],[188,175,48]],
  [[-99,155,134],[-74,214,129],[-6,260,108],[79,252,74]],
  [[-99,191,95],[-47,250,68],[47,277,42],[148,221,8]],
  [[-143,85,120],[-163,151,124],[-208,117,96],[-225,42,40]],
  [[-142,115,108],[-178,173,69],[-226,114,25],[-227,36,-8]],
  [[-118,107,148],[-91,157,185],[-19,147,203],[72,161,183]],
  [[-123,109,151],[-109,138,166],[-89,138,176],[-57,133,188]],
  [[25,164,179],[102,140,169],[162,118,137],[194,55,82]],
  [[68,189,160],[142,174,132],[188,116,85],[213,66,42]],
  [[92,167,105],[181,161,72],[208,117,19],[221,37,-11]]
]
const girlWisps=[
  [[80,161,128],[20,150,178],[-83,127,187],[-159,70,145],[-172,37,114]],
  [[58,155,150],[20,127,190],[-65,112,186],[-133,55,161]],
  [[73,168,137],[2,133,187],[-51,127,196],[-106,97,180]],
  [[60,153,163],[35,125,180],[24,97,197],[5,82,200]],
  [[56,154,153],[14,131,184],[-35,104,192],[-88,84,179]],
  [[80,169,147],[109,125,169],[155,95,147],[182,37,131]],
  [[82,173,129],[128,153,149],[181,113,115],[215,8,57]],
  [[80,159,136],[70,141,166],[89,108,179],[136,68,161]],
  [[43,159,134],[-101,172,152],[-173,126,132],[-201,64,90]],
  [[-36,159,141],[-162,123,139],[-201,65,117],[-217,-1,49]],
  [[62,167,103],[171,147,119],[215,83,61],[230,4,25]]
]

export function hair(girl,parent,Sculpt) {
  const mass=new Sculpt(), uv=[]
  function grid(n,m,point,color,k=0) {
    mass.grid(n,m,point,color)
    const wide=n>24 ? 6 : n===4 ? .12 : 1
    for(let j=0;j<=m;j++)for(let i=0;i<=n;i++) {
      uv.push(wide*i/n+k*.38,j/m)
    }
  }
  const hairline=a=>{
    const front=max(0,cos(a))
    const depth=pow(max(0,-cos(a)),.48)
    return (girl?-58:-37)+(girl?214:191)*pow(front,1.25)-depth*(girl?142:152)
  }
  grid(56,16,(u,v)=>{
    const a=u*tau
    const y=hairline(a), b=mix(Math.acos((y-18)/248),0,v)
    const volume=bell((cos(b)-.57)/.285)
    const x=sin(b)*(216+6*volume), z=sin(b)*(222+17*volume)
    return V(sin(a)*x,18+248*cos(b),-12+cos(a)*z)
  },(u,v)=>rgb(0x0b0b14).lerp(rgb(0x262839),(.55+.35*cos(u*tau*17))*bell((v-.55)/.25)))
  for(let i=0;i<15;i++) {
    const a=1.25+i*(tau-2.5)/14
    const at=(r,y,da=0)=>[sin(a+da)*r,y,-13+cos(a+da)*r]
    const offset=cos(i*3.5)*11, nape=pow(sat(-cos(a)*1.17),.53)
    const bend=girl?-.19:.27
    const path=[at(47,251,bend*2),at(178,165,bend),at(218,45,bend*.19),
      at(196,-42-65*nape+offset,-bend*.18),at(134-18*nape,-71-131*nape+offset,-bend*.43)]
    lock(grid,path,41+(i%3)*3,11+i%3,i,true)
  }
  for(const s of [-1,1]) {
    const tip=girl?-70:-17
    lock(grid,[[s*116,164,121],[s*172,115,115],[s*195,37,89],[s*197,tip,63]],35,15,4)
    lock(grid,[[s*146,124,118],[s*185,73,99],[s*189,24,96],[s*193,tip+3,87]],17,8,2)
    lock(grid,[[s*160,117,125],[s*194,74,104],[s*193,35,108],[s*197,tip+15,98]],3,2,1)
    if(girl)lock(grid,[[s*162,109,126],[s*189,53,106],[s*188,-38,95],[s*166,-90,82]],10,6,0)
  }
  for(const [i,[points,w,d]] of (girl?fringe:quiff).entries())lock(grid,points,w,d,i)
  for(const [i,points] of (girl?girlWisps:boyWisps).entries())lock(grid,points,1.8+i%3,1.6+i%2,i)
  const mesh=mass.build(parent,'Swept fringe',new THREE.MeshStandardMaterial({
    vertexColors:true,roughness:.72,metalness:.025,side:THREE.DoubleSide,map:combTexture()
  }))
  mesh.geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
  return mesh
}

