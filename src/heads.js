import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Head-space dimensions below in millimetres. The eyes are on y = 0, facing +Z.
const V = (x=0, y=0, z=0) => new THREE.Vector3(x, y, z)
const { sin, cos, max, min, abs, sqrt, PI, exp, pow } = Math
const tau = PI * 2
const mix = (a,b,t) => a + (b-a)*t
const sat = x => min(1,max(0,x))
const bell = x => exp(-x*x)
const rgb = c => new THREE.Color(c)
const bodyMaterial = () => new THREE.MeshStandardMaterial({vertexColors:true, roughness:.78, side:THREE.DoubleSide})

// Static parts with one local pivot share one draw call.
class Sculpt {
  constructor() { this.parts = [] }
  add(geo, paint) {
    const {position:p} = geo.attributes
    const colors = new Float32Array(3*p.count)
    const solid = typeof paint !== 'function' && rgb(paint)
    for (let i=0; i<p.count; i++) {
      const col = solid || paint(p.getX(i), p.getY(i), p.getZ(i), i)
      col.toArray(colors, i*3)
    }
    geo.deleteAttribute('uv')
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    this.parts.push(geo)
    return geo
  }
  grid(n, m, at, color) {
    const pts = [], tri = [], colors = []
    for (let j=0; j<=m; j++) for (let i=0; i<=n; i++) {
      const u=i/n, v=j/m, a=j*(n+1)+i, b=a+n+1
      pts.push(at(u,v))
      colors.push(typeof color==='function' ? color(u,v) : rgb(color))
      if(i<n && j<m) tri.push(a,a+1,b,b,a+1,b+1)
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts)
    geo.setIndex(tri)
    geo.computeVertexNormals()
    return this.add(geo, (_,y,z,i) => colors[i])
  }
  ball(x,y,z,w,h,d,c,angle=0,detail=10) {
    this.add(new THREE.SphereGeometry(1,detail, Math.max(5,Math.round(.7*detail))).scale(w,h,d)
      .rotateZ(angle).translate(x,y,z),c)
  }
  path(nodes,r,color,steps=12,rays=6,loop=false) {
    const curve = new THREE.CatmullRomCurve3(nodes.map(p=>V(...p)),loop)
    return this.add(new THREE.TubeGeometry(curve,steps,r,rays,loop),color)
  }
  build(parent,name,material=bodyMaterial()) {
    const combined=mergeGeometries(this.parts)
    const mesh=new THREE.Mesh(combined,material)
    mesh.name=name
    mesh.castShadow=true
    parent.add(mesh)
    this.parts.length=0
    return mesh
  }
}

// Cranium, jaw and facial relief. Curved point spacing concentrates vertices on
// the nose and lips. The hand-drawn iris, lash and blush pigments follow this
// surface, including around the cheeks in profile.
const profile = [
  // y, width, front, back
  [-223,  1, 60, 60], [-215, 50,112,  -3], [-195,93,147,-53],
  [-165,134,169,-101],[-129,166,180,-141],[-86,192,187,-174],
  [-47,202,193,-189],[0,204,195,-202],[48,205,196,-207],
  [105,197,188,-197],[166,170,155,-174],[215,107,98,-128],
  [238,59,50,-78],[245,1,-10,-10]
]
function section(y,k) {
  let i=0
  while(i<profile.length-2 && y>profile[i+1][0]) i++
  const p=profile[max(0,i-1)], a=profile[i], b=profile[i+1], q=profile[min(i+2,profile.length-1)]
  const h=b[0]-a[0], t=(y-a[0])/h, r=1-t
  const s=(b[k]-p[k])*h/(b[0]-p[0]), f=(q[k]-a[k])*h/(q[0]-a[0])
  return a[k]*r*r*(1+2*t)+b[k]*t*t*(1+2*r)+r*t*(r*s-t*f)
}
function surface(x,y,girl) {
  const a=abs(x), reach=section(y,1)*(girl ? 1-.076*bell((y+141)/81) : 1)
  const slope=sqrt(max(0,1-(x/reach)**2))
  const high=section(y,2), low=section(y,3)
  const base=(high+low)/2+(high-low)/2*pow(slope,.8)
  const tip=(girl?24:29)*bell(a/25)*bell((y+46)/17)
  const nose=15*bell(a/19)*bell((y+22)/49)+tip+9*bell((a-21)/13)*bell((y+53)/11)
  const lips=(girl?8:11)*bell((y+103)/28)*bell(a/61)
  const socket=bell((a-83)/48)
  const eyes=socket*(9*bell(y/29)-5*bell((y-32)/19)+5*bell((y-56)/18))
  const cheeks=11*bell((a-114)/52)*bell((y+62)/42)
  return base+slope*(nose+lips+eyes+cheeks)
}

function face(parent,girl) {
  const sheet = document.createElement('canvas')
  sheet.width = sheet.height = 640
  const ink = sheet.getContext('2d')
  const map = new THREE.CanvasTexture(sheet)
  map.colorSpace=THREE.SRGBColorSpace
  const points=[], uv=[], index=[]
  const rows=49, cols=64
  for(let r=0;r<=rows;r++) {
    const y=mix(-223,245,r/rows), radius=section(y,1)*(girl ? 1-.076*bell((y+141)/81) : 1)
    const rear=section(y,3), front=section(y,2)
    for(let c=0;c<=cols;c++) {
      let a=c/cols*tau-PI
      a-=.48*sin(a)
      const x=sin(a)*radius
      const z=cos(a)>=0 ? surface(x,y,girl) : (front+rear)/2+cos(a)*(front-rear)/2
      points.push(V(x,y,z))
      uv.push(cos(a)>-.02 ? .5+x/512 : (a>0?.995:.005), .5+y/512)
      const i=r*(cols+1)+c,j=i+cols+1
      if(c<cols && r<rows) index.push(i,i+1,j,j,i+1,j+1)
    }
  }
  const geo = new THREE.BufferGeometry().setFromPoints(points)
  geo.setIndex(index)
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
  geo.computeVertexNormals()
  // Blend shape deltas are evaluated by the GPU. Keep the canines clear by
  // concentrating lip displacement along the centre line of the mouth.
  geo.morphTargetsRelative=true
  const jaw=[], pout=[]
  for(const v of points) {
    const falloff=bell(v.x/83)*sat((v.z+50)/180)
    const low=falloff*sat((-v.y-80)/85)
    jaw.push(0,-11*low,-4*low)
    const lip=falloff*bell((v.y+103)/22)*bell(v.x/29)
    pout.push(-.1*v.x*lip,0,15*lip)
  }
  geo.morphAttributes.position=[new THREE.Float32BufferAttribute(jaw,3),new THREE.Float32BufferAttribute(pout,3)]
  const mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map,roughness:.93}))
  mesh.name='Portrait'
  mesh.castShadow=true
  parent.add(mesh)

  // Canvas coordinates here have positive Y down. Expressions change only the
  // selected features. No texture upload on frames where the pigments match.
  const ctx=ink
  const oval = (x,y,w,h,color) => {
    ctx.fillStyle=color
    ctx.beginPath(); ctx.ellipse(x,y,w,h,0,0,tau); ctx.fill()
  }
  function tint(x,y,w,h,color) {
    ctx.save()
    ctx.translate(x,y); ctx.scale(w,h)
    const g=ctx.createRadialGradient(0,0,0,0,0,1)
    g.addColorStop(0,color); g.addColorStop(1,color.slice(0,7)+'00')
    oval(0,0,1,1,g)
    ctx.restore()
  }
  function fill(path,color) {
    ctx.fillStyle=color
    ctx.fill(new Path2D(path))
  }
  function stroke(path,color,width) {
    ctx.strokeStyle=color
    ctx.lineWidth=width
    ctx.lineCap='round'
    ctx.stroke(new Path2D(path))
  }
  function grad(top,bottom,colors) {
    const g=ctx.createLinearGradient(0,top,0,bottom)
    colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c))
    return g
  }
  function eye(s,p) {
    ctx.save()
    ctx.translate(84*s,0)
    ctx.scale(s,1)
    const {blink,shock,smug,shy,laugh,happy,sad,cold,look,wink}=p
    const open=sat(1-blink-laugh*.94-(s===1?wink:0))
    const tall=(girl ? 35 : 26)+(girl?10:21)*shock-10*smug-9*cold-5*shy+4*sad
    const h=3+open*tall
    const arch= (girl? 8:4)+10*cold+5*smug-16*sad
    const mid=-2-2*shock+5*shy
    // Two curves form the moving eyelid mask.
    const top=mid-h,bot=mid+h*.66-5*happy
    const lid='M -51 7 C -32 '+top+' 15 '+(top-6)+' 51 '+(-arch)
    const shape=lid+' Q 17 '+bot+' -14 '+(bot*.88)+' Q -37 '+(bot*.81)+' -51 7 Z'
    tint(8,-10,68,42,'#b348584a')
    if(open>.14) {
      ctx.save()
      ctx.clip(new Path2D(shape))
      ctx.fillStyle=grad(-22,15,['#b5a4b8','#fff1eb','#fffefa'])
      ctx.fillRect(-58,-46,118,95)
      const r=(girl?26:22)-7*shock
      ctx.translate(s*look-3,-3-4*shock+4*shy)
      ctx.scale(1,1.18)
      oval(0,0,r,r,'#261525')
      oval(0,0,r-3,r-3,grad(-16,24,girl ?
        ['#201733','#522638','#b74422','#ffa420'] : ['#170f29','#3b2235','#7d3627','#ffb34a']))
      oval(0,-2,r*.55,r*.68,'#1b1325')
      oval(-s*8,-10,6,5.6,'#fffaf1')
      oval(s*10,6,2.8,2.8,'#fff7df')
      ctx.restore()
      stroke('M 12 '+(bot*.74-arch*.12)+' Q 31 '+(bot*.62-arch*.31)+' 51 '+(-arch),'#84413f',2.5)
      const wing=girl?16:6
      fill(lid+' L '+(51+wing)+' '+(-arch-10)+' Q 57 '+(-arch-8)+' 53 '+(-arch-7)+
        ' C 19 '+(top-18)+' -30 '+(top-8)+' -51 7 Z','#281624')
      if(girl) {
        fill('M 34 '+(-arch-11)+' l 17 -11 l -5 15 Z','#281624')
        fill('M 45 '+(-arch-6)+' l 17 -10 l -9 15 Z','#281624')
      }
      stroke('M -38 '+(top*.62-7)+' Q -12 '+(top-12)+' 16 '+(top-11),'#9b4b465e',2.5)
    } else {
      const k=8-28*max(laugh,wink)
      fill('M -47 6 Q 9 '+(k-17)+' 59 -4 Q 9 '+(k+3)+' -47 6','#2a1421')
    }
    ctx.translate(0, (girl?-70:-59)-18*shock-(s===1 ? 19 : -6)*smug+7*cold+5*shy-6*happy)
    ctx.rotate((girl?-.01:.04)-cold*.3+sad*.37+shy*.14-(s===1?.03:.23)*smug)
    fill(girl ? 'M-48 5 C -48 -2 -40 -5 -26 -6 Q 26 -18 53 9 Q 22 -6 -19 4 Q -45 11 -48 5' :
      'M-51 6 Q -51 -4 -37 -7 C 5 -17 30 -21 56 8 Q 20 -5 -5 4 L-40 14 Q-50 15 -51 6',
      girl?'#4a2631':'#291925')
    ctx.restore()
  }
  function smile(p) {
    const {shock,smug,shy,laugh,happy,sad,cold,talk,pout}=p
    ctx.save()
    ctx.translate(girl?0:smug*7,103+shock*6)
    ctx.rotate((girl?.02:-.06)-smug*.13)
    const purse=girl ? 0 : sat(.13+.71*smug+shock*.8-happy*.8)
    if(pout>.5) {
      const v=5+talk*11
      fill('M-21 -1 C -9 -22 -4 -22 0 -16 C 12 -23 15 -7 23 2 Q 2 29 -21 -1',
        grad(-20,17,['#b34348','#e87469','#f98679']))
      oval(0,0,12,v,'#612136')
      stroke('M -5 10 Q -1 13 5 11','#ffb599',3)
      ctx.restore()
      return
    }
    const wide=(girl?65:52)+happy*9+9*laugh-18*shy-14*cold-31*shock
    const w=max(20,wide*(1-purse*.56))
    const curl=(girl?12:9)+happy*5+10*smug-22*sad-11*cold-12*shock
    const opening=max(1,(girl?22:3)+talk*(girl?20:26)+26*happy+15*laugh+29*shock-22*shy-23*cold-17*sad)
    ctx.scale(w/60,1)
    const base=-curl
    const upper='M -60 '+base+' Q -33 '+(-opening*.2+curl*.33)+' 0 '+(-opening*.24)+
      ' Q 25 '+(-opening*.26+curl*.23)+' 60 '+(base-smug*10)
    const shape=upper+' C 39 '+(opening*1.17+curl*.23)+' -36 '+(opening*1.17+curl*.23)+' -60 '+base+' Z'
    tint(0,0,82,23+opening*.39,'#f4646577')
    ctx.save()
    ctx.clip(new Path2D(shape))
    ctx.fillStyle='#571429'
    ctx.fillRect(-61,-60,122,162)
    if(opening>9 && shock<.5) {
      const y=opening*.12+4
      fill('M -58 '+(base-12)+' L 58 '+(base-12)+' L 43 '+(y-5)+' Q 4 '+(y+8)+' -43 '+(y-4)+' Z',
        grad(-14,12,['#d6bec0','#fffcdf','#ffffff']))
    }
    if(opening>18) oval(0,opening*.91,36,opening*.36,'#ed5a6c')
    ctx.restore()
    stroke(upper,'#692138',girl?4:5)
    stroke('M -13 '+(opening*.85+8)+' Q 0 '+(opening*.85+12)+' 14 '+(opening*.85+7),'#dd7363',3)
    if(purse>.53) {
      ctx.globalAlpha=.18*purse
      fill('M-47 0 Q -17 -27 0 -14 Q 23 -22 39 0 Q 24 -7 0 -5 Q -20 -7 -47 0','#ce5160')
    }
    ctx.restore()
  }
  let old=''
  return p=>{
    mesh.morphTargetInfluences[0]=sat(.7*p.talk+.53*p.happy+.4*p.shock)
    mesh.morphTargetInfluences[1]=p.pout
    const key=Object.values(p).map(n=>Math.round(n*12)).join(':')
    if(key===old)return
    old=key
    ctx.setTransform(1.25,0,0,1.25,320,320)
    ctx.fillStyle=grad(-256,256,girl ?
      ['#d77856','#ffb891','#ffba94','#ffb08a','#eb855f'] :
      ['#d38962','#ffc49d','#ffc099','#ffbb93','#e9936c'])
    ctx.fillRect(-256,-256,512,512)
    for(const s of [-1,1]) {
      tint(122*s,53,77,45,'#fc546884')
      ctx.globalAlpha=sat(.08+.84*p.shy+.51*p.happy)
      tint(102*s,50,107,61,'#fa1b57cc')
      ctx.globalAlpha=girl?.65:.42
      for(let i=0;i<3;i++) stroke('M '+(s*(107+i*14))+' 54 l 6 -10','#f83f5d',3.5)
      ctx.globalAlpha=1
      oval(s*142,40,6,3,'#ffe2bb')
      eye(s,p)
      oval(s*18,59,5.4,2.3,'#ba5c52')
    }
    tint(0,43,34,23,'#ed68508d')
    oval(-4,41,7,3,'#ffdeb7')
    if(!girl) {
      fill('M -148 58 L -113 103 L -133 86 Z','#b5504e')
      stroke('M -144 84 L -129 77 M -136 93 L -119 86','#b35249',2.8)
    } else oval(128,76,2.4,2.4,'#8d4f48')
    smile(p)
    map.needsUpdate=true
  }
}


// Sweep elliptical cross sections along the comb line. Fade colour at the roots
// and paint two soft highlights along the bend instead of using plastic shine.
function lock(sculpt,points,width,depth,plum=0,idx=0) {
  const path=new THREE.CatmullRomCurve3(points.map(p=>V(...p)))
  const n=10,m=12
  const frames=[]
  let prior
  for(let j=0;j<=m;j++) {
    const t=j/m
    const pt=path.getPoint(t), tangent=path.getTangent(t)
    let up=pt.clone().sub(V(0,6,-24)).normalize()
    let side=tangent.clone().cross(up).normalize()
    if(prior&&side.dot(prior)<0)side.negate()
    up=side.clone().cross(tangent).normalize()
    prior=side.clone()
    const r=pow(max(.001,sin(PI*pow(t,.79))),.67)
    frames.push([pt,side.multiplyScalar(r*width),up.multiplyScalar(r*depth)])
  }
  const base=rgb(plum?0x291a2b:0x171421)
  const light=rgb(plum?0x74425a:0x484867)
  sculpt.grid(n,m,(u,v)=>{
    const [pt,s,b]=frames[Math.round(v*m)]
    return pt.clone().addScaledVector(s,sin(u*tau)).addScaledVector(b,cos(u*tau))
  },(u,v)=>{
    const l=max(0,cos(u*tau))
    const shimmer=bell((v-.45-.035*cos(idx*4)-.05*sin(u*tau))/.095)
    return base.clone().lerp(light,.055*(idx%3)+.1*l+.32*l*shimmer)
      .multiplyScalar(.55+.48*l+.23*sin(PI*v))
  })
}
function hair(girl,parent) {
  const mass=new Sculpt()
  const deep=girl?0x271624:0x181522
  const gloss=girl?0x502b3c:0x2c2b40
  const hairline=a=>{
    const front=max(0,cos(a))
    return (girl?-112:-45)+(girl?254:186)*pow(front,1.35)-pow(max(0,-cos(a)),.48)*(girl?106:145)
  }
  mass.grid(54,14,(u,v)=>{
    const a=u*tau
    const y=hairline(a), b=mix(Math.acos((y-18)/243),0,v)
    const x=sin(b)*215, z=sin(b)*218
    const side=girl?sat((-cos(a)+.33)*2)*sat(-cos(b)*1.29):0
    return V(sin(a)*(x+33*side),18+243*cos(b),-12+cos(a)*(z+46*side))
  },(u,v)=>rgb(deep).lerp(rgb(gloss),(.5+.5*cos(u*tau*17))*bell((v-.55)/.25)))
  // Back of hair and the locks in front of each ear.
  for(let i=0;i<12;i++) {
    const a=1.23+i*(tau-2.46)/11
    const at=(r,y,da=0)=>[sin(a+da)*r,y,-13+cos(a+da)*r]
    const offset=cos(i*3.5)*9, nape=pow(sat(-cos(a)*1.18),.6)
    const path=girl ?
      [at(58,251,.2),at(182,166,.06),at(222,28),at(218,-123+offset,-.05),at(146,-196-37*nape+offset,-.088)] :
      [at(44,254,.61),at(178,165,.19),at(220,45,.04),at(194,-59-56*nape+offset,-.04),at(127-4*nape,-77-124*nape+offset,-.12)]
    lock(mass,path,girl?55:50,girl?16:14,girl,i)
  }
  for(const s of [-1,1]) {
    if(girl) {
      lock(mass,[[s*71,206,110],[s*182,131,92],[s*198,17,90],[s*189,-105,85],[s*129,-194,105]],40,20,1,3)
      lock(mass,[[s*122,164,117],[s*187,79,93],[s*176,-45,116],[s*188,-137,92]],25,14,1,4)
    } else {
      lock(mass,[[s*86,195,130],[s*179,130,104],[s*195,39,83],[s*201,-18,62]],42,16,0,4)
      lock(mass,[[s*90,192,115],[s*186,124,96],[s*202,60,69],[s*201,10,51]],32,20,0,1)
    }
  }
  const front=girl ? [
    [[[-58,199,86],[-21,199,155],[84,150,182],[162,101,125],[203,4,68]],60,31],
    [[[-49,176,131],[-1,160,185],[96,117,169],[146,56,147]],38,20],
    [[[-36,162,150],[1,134,195],[53,113,187],[79,86,176]],19,11],
    [[[-49,219,69],[-105,188,133],[-153,120,138],[-193,31,98]],50,26],
    [[[-35,221,102],[-65,173,165],[-141,115,156],[-163,54,129]],38,25],
    [[[-40,179,139],[-77,139,183],[-115,111,167],[-152,76,144]],23,13],
    [[[-9,171,167],[-43,143,179],[-59,105,189],[-98,83,176]],16,12]
  ] : [
    [[[-94,170,111],[-62,255,102],[58,251,74],[151,190,36],[220,203,-20]],61,34],
    [[[-74,183,126],[-14,222,161],[115,198,123],[199,152,51],[235,130,-36]],55,31],
    [[[-83,161,146],[-24,177,193],[92,164,183],[181,98,111],[211,30,62]],44,28],
    [[[-82,146,163],[-35,140,203],[45,130,199],[109,144,184],[178,127,138]],30,19],
    [[[-83,137,158],[-59,117,181],[-37,103,203],[10,112,201]],15,9],
    [[[-65,219,37],[-124,210,74],[-201,151,47],[-217,46,8]],53,36],
    [[[-74,182,103],[-136,167,136],[-178,106,113],[-206,77,90]],51,27],
    [[[-70,163,144],[-126,143,165],[-154,94,143],[-170,53,119]],26,15],
    [[[-75,171,139],[-117,139,167],[-137,104,146],[-143,75,141]],18,14],
    [[[0,242,12],[75,269,-33],[163,233,-38],[198,219,-103]],30,25]
  ]
  for(const [i,[nodes,w,h]] of front.entries())lock(mass,nodes,w,h,girl,i)
  const mesh=mass.build(parent,'Comb lines',new THREE.MeshStandardMaterial({
    vertexColors:true,roughness:.76,metalness:.04,side:THREE.DoubleSide
  }))
  return mesh
}

const gold=0xffbd45, apricot=0xe2802b, cream=0xffed98, brass=0x944022
function ears(girl,parent) {
  const shape=new Sculpt(), rings=[]
  for(const s of [-1,1]) {
    if(!girl) {
      shape.ball(s*203,-36,-8,38,57,28,0xf9a37e,-s*.19,16)
      shape.ball(s*214,-32,12,19,36,10,0xd86557,-s*.12)
      shape.ball(s*210,-46,20,11,20,8,0xffae8b,-s*.69)
      shape.path([[199*s,-8,20],[225*s,-4,16],[227*s,-26,22],[216*s,-48,23]],4,0xffb692)
      continue
    }
    // The curved rim folds around a dark ochre bowl. Each side is a single
    // closed swept shell rather than a cone attached to the cheek.
    const earPoint=(u,v)=>{
      const a=tau*u
      const x=175+267*v
      const radius=69*pow(max(.0001,1-v),.8)*(.79+.44*sin(v*PI))
      const y=-51+129*v+16*sin(2*PI*(v-.46))
      const z=1-55*v+27*cos(a)*pow(1-v,.55)
      const fold=34*pow(max(0,1-v),.8)*bell((abs(sin(a))-.74)/.21)*max(0,cos(a))
      return V(s*x,y+radius*sin(a),z+fold)
    }
    shape.grid(20,14,earPoint,(u,v)=>{
      const edge=abs(sin(u*tau))
      const k=sat((edge-.24)*1.73)
      const outer=rgb(0x77ad39).lerp(rgb(0xe2e66b),sat(.1+.49*v+.22*sin(tau*u)))
      const shade=rgb(0x80752b).lerp(rgb(0xffca4a),v)
      return shade.lerp(outer,cos(tau*u)>0?k:1)
    })
    const rim=[]
    for(let i=0;i<=10;i++)rim.push(earPoint(.157,.04+i*.085).toArray())
    shape.path(rim,4,0xffdd75,16)
    for(let i=0;i<2;i++) {
      const hoop=new Sculpt()
      const anchor=earPoint(.88,i===0?.283:.45)
      const r=i===0?24:14
      hoop.ball(0,0,0,8,8,7,cream)
      hoop.ball(0,0,5,5,5,5,i?0xffc948:0xa40532)
      hoop.add(new THREE.TorusGeometry(r,i===0?5.5:4.5,7,18)
        .scale(.83,1,.91).rotateY(.29*s).translate(0,-r,-2),
        (x,y,z)=>rgb(gold).lerp(rgb(cream),sat(.45+.035*x+.03*z)))
      const mesh=hoop.build(parent,'Pierced gold')
      mesh.position.copy(anchor); mesh.position.y+=6
      mesh.userData.anchorY=mesh.position.y
      rings.push(mesh)
    }
  }
  const outer=shape.build(parent,'Ears')
  return {outer,rings}
}


function regalia(parent) {
  const pieces=new Sculpt(), glasses=new Sculpt()
  // Rolled horn-rimmed frames arc gently away from the nose.
  for(const s of [-1,1]) {
    const framePt=(x,y)=>[s*x,y,226-.00135*x*x]
    const loop=[[27,37],[97,43],[166,41],[176,26],[171,-29],[155,-43],
      [82,-46],[31,-40],[19,-22],[17,20]].map(a=>framePt(...a))
    glasses.path(loop,6.7,(x,y)=>rgb(0x492032).lerp(rgb(0x28182c),sat(.5+.02*y)),48,8,true)
    glasses.path([[20,35],[46,41],[132,42],[184,38]].map(a=>framePt(...a)),5,0x382133,24)
    glasses.path([[s*178,29,183],[s*200,29,119],[s*215,24,42],[s*239,-3,-5]],6,0x3a1d30,15)
    glasses.ball(s*176,28,191,7,7,6,cream)
    glasses.path([[s*183,32,165],[s*188,32,155],[s*192,31,142]],6.6,gold,5)
    glasses.path([[31,-41],[82,-46],[139,-45],[157,-42]].map(([x,y])=>{
      const a=framePt(x,y)
      a[2]+=6
      return a
    }),1.7,gold,16,5)
    // Small lower canines point up from the corners of her smile.
    pieces.grid(13,8,(u,t)=>{
      const r=12*pow(.001+1-t,.73), x=s*(67+6*t)
      const y=-126+35*t
      return V(x+r*sin(tau*u),y,surface(x,y,true)+.8+r*cos(tau*u)+12*t)
    },(u,t)=>rgb(0xffac50).lerp(rgb(0xffffe6),sat(t*2+.3)))
    pieces.ball(s*67,-126,surface(67,-126,true)+.7,12,6,11,0xffc060)
  }
  glasses.path([[-20,20,225],[0,24,231],[20,20,225]],5.5,0x3c2130)
  pieces.build(parent,'Ivory')
  const frames=glasses.build(parent,'Spectacles')
  frames.castShadow=false
  return frames
}

// Freestanding coronet. Its pivot stays at the bottom rim, so the entire
// object can be reparented from one character to the other.
function coronet(parent) {
  const crown=new THREE.Group()
  crown.name='Coronet'
  crown.position.set(0,.196,.009)
  crown.rotation.set(-.035,.04,-.089)
  crown.scale.setScalar(.001)
  parent.add(crown)
  const metal=new Sculpt(), jewels=new Sculpt()
  const r=183
  function pointAt(a,y,d) {return V(sin(a)*d,y,cos(a)*d)}
  function band(low,high,rad,shade) {
    metal.add(new THREE.CylinderGeometry(rad,rad,high-low,56,1,true)
      .translate(0,(low+high)/2,0),shade)
  }
  function beading(y,rad,thickness,color) {
    metal.add(new THREE.TorusGeometry(rad,thickness,7,56).rotateX(PI/2).translate(0,y,0),color)
  }
  band(0,48,r,brass)
  band(10,36,r+1,0xb45129)
  beading(1,r,7.5,gold)
  beading(8,r+4,3.4,cream)
  beading(39,r,8,apricot)
  beading(43,r+3,3.7,cream)
  for(let j=0;j<48;j++) {
    const a=tau*j/48, center=pointAt(a,23,r+4)
    metal.ball(...center.toArray(),6,6,6,j%3===0?gold:cream,0,6)
  }
  const count=8
  for(let j=0;j<count;j++) {
    const a=j*tau/count, half=PI/count
    const height=j===0?193:j%2===0?149:127
    const gemHeight=j===0?105:j%2===0?94:85
    const gemRadius=j===0?36:22
    const peak=(u,v)=>{
      const b=(2*u-1)*half
      const y=43+v*((height-43)*pow(1-abs(2*u-1),2)+12)
      return pointAt(a+b,y,r+(y-43)*.165)
    }
    metal.grid(16,3,peak,(u,v)=>rgb(0xdc7421).lerp(rgb(0xffc652),.28+.48*v+.22*sin(tau*u)))
    const rim=[]
    for(let i=0;i<=16;i++)rim.push(peak(i/16,1).toArray())
    metal.path(rim,6.3,gold,24,7)
    metal.ball(...peak(.5,1).toArray(),12,12,12,cream)
    // Oval bezels set with faceted rubies.
    const center=pointAt(a,gemHeight,r+15)
    const frame=new THREE.TorusGeometry(gemRadius+6,6.8,7,20)
    frame.scale(1,1.31,1).rotateX(.15).rotateY(a).translate(...center.toArray())
    metal.add(frame,gold)
    const inner=new THREE.TorusGeometry(gemRadius+1,2.5,5,20)
    inner.scale(1,1.31,1).rotateX(.15).rotateY(a).translate(...pointAt(a,gemHeight,r+20).toArray())
    metal.add(inner,cream)
    jewels.add(new THREE.SphereGeometry(gemRadius,10,7)
      .scale(1,1.29,.65).rotateX(.15).rotateY(a).translate(...pointAt(a,gemHeight,r+18).toArray()),
      (x,y,z)=>rgb(0x850623).lerp(rgb(0xff183a),sat(.5+(y-gemHeight)/gemRadius)))
    const spark=pointAt(a-.07,gemHeight+gemRadius*.6,r+18+gemRadius*.58)
    metal.ball(...spark.toArray(),4,6,4,0xfffee6,0,6)
    const small=pointAt(a+half,63,r+2)
    metal.ball(...small.toArray(),9,12,9,cream,0,7)
  }
  metal.build(crown,'Filigree',new THREE.MeshStandardMaterial({
    vertexColors:true,side:THREE.DoubleSide,roughness:.39,metalness:.18
  }))
  jewels.build(crown,'Rubies',new THREE.MeshStandardMaterial({
    vertexColors:true,flatShading:true,roughness:.23,metalness:.05
  }))
  return crown
}

export function makeHead(girl=false) {
  const root=new THREE.Group()
  root.name=girl?'Regent':'Suitor'
  const model=new THREE.Group()
  model.scale.setScalar(.001)
  root.add(model)
  const paint=face(model,girl), coiffure=hair(girl,model)
  const {outer,rings}=ears(girl,model)
  const pigment=outer.geometry.attributes.color
  const warm=rgb(0xff5448)
  const original=girl?pigment.array.slice():null
  let blush=0
  const spectacles=girl ? regalia(model) : null
  const crown=girl ? coronet(root) : null
  let last=-1
  const p={blink:0,shock:0,smug:0,shy:0,laugh:0,happy:0,sad:0,cold:0,look:0,wink:0,talk:0,pout:0}
  function update(t,mood='idle',talk=false,strength=1,motion={}) {
    const dt=last<0?1:sat(t-last)
    last=t
    const {stride=0,pace=0,run=0}=motion
    const phase=t+(girl?.813:0)
    const coef=1-exp(-dt*13)
    const match=(...states)=>states.includes(mood)?sat(strength):0
    const set=(key,target)=>{p[key]=mix(p[key],target,coef)}
    const laugh=match('laugh')
    set('shock',match('shock'))
    set('shy',match('shy','love'))
    set('smug',max(match('smug','pose','collar'),girl?0:.58*match('idle')))
    set('sad',match('sad','bow'))
    set('laugh',laugh)
    set('cold',match('cold','glasses'))
    set('happy',max(.65*match('grin','love','laugh','wave'),.24*match('pose')))
    set('wink',match('pose','wave')*sat(.12+2*sin(phase*4)))
    set('pout',girl ? 0 : match('pose','collar'))
    p.blink=sat((.092-abs(phase%3.95-2.17))/.068)
    p.look=Math.round((girl?-6:9)*(.58+.42*Math.tanh(sin(phase*1.67)*7))+7*p.smug-7*p.shy)
    const beat=Math.floor(phase*24)/24
    p.talk=talk?Math.round((.55+.26*sin(24*beat)+.19*sin(38*beat))*8)/8:0
    paint(p)
    const swing=sin(stride)*pace*(1+.5*run)
    coiffure.rotation.set(.011*sin(2*phase)+.029*swing,0,.011*swing)
    if(girl) {
      const red=sat(p.shy+.44*p.happy+.3*p.shock)
      // Blushing spreads from ear tips toward the cheek.
      const shade=Math.round(red*20)
      if(blush!==shade) {
        blush=shade
        const pos=outer.geometry.attributes.position
        for (let i=0;i<pos.count;i++) {
          const f=shade*.047*sat((abs(pos.getX(i))-200)/182)
          pigment.setXYZ(i,mix(original[3*i],warm.r,f),
            mix(original[3*i+1],warm.g,f),mix(original[3*i+2],warm.b,f))
        }
        pigment.needsUpdate=true
      }
      outer.scale.y=1+.038*sin(phase*4)+.2*p.shock-.08*p.shy
      rings.forEach((ring,i)=>{
        ring.position.y=ring.userData.anchorY*outer.scale.y
        ring.rotation.x=.09*sin(phase*4+i)+.34*swing
        ring.rotation.z=.05*sin(phase*3+i)+.11*swing
      })
      spectacles.position.y=match('glasses')*(8+6*sin(5*phase))
    }
  }
  update(0)
  return {root,update,crown}
}

