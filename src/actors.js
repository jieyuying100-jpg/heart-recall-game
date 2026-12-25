import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { makeHead } from './heads.js'

const { sin, cos, PI, abs, max, min, sqrt } = Math
const TAU = 2 * PI
const V = (x=0,y=0,z=0) => new THREE.Vector3(x,y,z)
const from = a => V(...a)
const clamp = t => min(1, max(0,t))
const mix = (a,b,w) => a + (b-a)*w
const signPow = (x,p) => Math.sign(x)*Math.pow(abs(x),p)
const down = V(0,-1,0)
const pair = [-1,1]
const ink = 0x202038, navy = 0x253052, piping = 0x526586, ivory = 0xfff3d5
const white = 0xfffbf8, cool = 0xcdd2eb, red = 0xd91d42, rose = 0xff4f5b
const velvet = 0x9a1534, wine = 0x621634, plum = 0x3a2340, leather = 0x583342
const gold = 0xffba54, pale = 0xffe592, bronze = 0xac5f32, ruby = 0xe70c43
const cloth = new THREE.MeshStandardMaterial({
  vertexColors:true, roughness:.73, metalness:.03, side:THREE.DoubleSide
})
function joint(parent,name,x=0,y=0,z=0) {
  const g=new THREE.Group()
  g.position.set(x,y,z)
  g.name=name
  parent.add(g)
  return g
}

// Build a single indexed, vertex-coloured mesh for every moving part of the rig.
// Ring coordinates are height, half-width, half-depth, depth offset, lateral offset.
class Atelier {
  constructor() {
    this.p=[]; this.c=[]; this.i=[]
  }
  vertex(p,c,shade=1) {
    const rgb = new THREE.Color(c)
    this.p.push(...p)
    this.c.push(rgb.r*shade,rgb.g*shade,rgb.b*shade)
  }
  grid(n,m,wrap,point,color) {
    const base=this.p.length/3, columns=wrap?n:n+1
    for(let j=0;j<=m;j++) for(let i=0;i<columns;i++) {
      const a=base+j*columns+i, b=base+j*columns+(i+1)%columns
      const [x,y,z,k=1] = point(i/n,j/m,j)
      this.vertex([x,y,z],typeof color==='function'?color(i/n,j/m,j):color,k)
      if(j<m && i<n) this.i.push(a,b,a+columns,b,b+columns,a+columns)
    }
    return this
  }
  loft(color,rows,n=20,warp,p=1) {
    return this.grid(n,rows.length-1,true,(u,v,j)=>{
      const [y,w,d=w,b=0,x=0,k=1]=rows[j], a=u*TAU
      const pt=[x+w*signPow(sin(a),p), y,b+d*signPow(cos(a),p),k]
      return warp ? warp(pt,a,v,j) : pt
    },color)
  }
  add(g,c,position,scale=[1,1,1],rot=[0,0,0]) {
    const a=g.attributes.position, start=this.p.length/3
    const matrix = new THREE.Matrix4().compose(from(position),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)),from(scale))
    const v=V()
    for(let j=0;j<a.count;j++) this.vertex(v.fromBufferAttribute(a,j).applyMatrix4(matrix).toArray(),c)
    const count=g.index?.count ?? a.count
    for(let j=0;j<count;j++) this.i.push(start+(g.index?g.index.getX(j):j))
    g.dispose()
    return this
  }
  ball(c,pos,size,rot,n=12) {
    return this.add(new THREE.SphereGeometry(1,n,Math.max(5,n>>1)),c,pos,size,rot)
  }
  box(c,pos,size,r=.005,rot) {
    return this.add(new RoundedBoxGeometry(...size,1,r),c,pos,[1,1,1],rot)
  }
  line(c,r,...points) {
    const path = new THREE.CatmullRomCurve3(points.map(from))
    return this.add(new THREE.TubeGeometry(path,points.length===2?1:points.length*2,r,5,false),c,[0,0,0])
  }
  // Ruled strip with a domed seam. Each row contains left and right endpoints.
  band(c,rows,rise=.004) {
    return this.grid(4,rows.length-1,false,(u,v,j)=>{
      const [x,y,z,X,Y,Z]=rows[j], bulge=sin(PI*u)
      return [mix(x,X,u),mix(y,Y,u),mix(z,Z,u)+bulge*rise,.78+bulge*.22]
    },c)
  }
  jewel(pos,r,c=ruby) {
    const [x,y,z]=pos
    this.ball(bronze,[x,y,z],[1.18*r,1.35*r,.48*r])
    this.ball(pale,[x,y,z+.14*r],[1.08*r,1.25*r,.54*r])
    this.ball(c,[x,y,z+.38*r],[.88*r,1.06*r,.57*r])
    this.ball(white,[x-.3*r,y+.42*r,z+.86*r],[.22*r,.29*r,.09*r],undefined,8)
    return this
  }
  finish(g,name='Costume') {
    const geo=new THREE.BufferGeometry()
    geo.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3))
    geo.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3))
    geo.setIndex(this.i)
    geo.computeVertexNormals()
    const obj=new THREE.Mesh(geo,cloth)
    obj.castShadow=true
    obj.name=name
    g.add(obj)
    return obj
  }
}

function satchel(b) {
  b.box(ink,[0,1.165,-.205],[.39,.475,.195],.071)
  b.box(navy,[0,1.19,-.268],[.37,.398,.11],.055)
  b.box(ink,[0,1.073,-.319],[.331,.198,.085],.035)
  b.box(0x2e3c5c,[0,1.068,-.338],[.315,.16,.062],.029)
  b.line(ink,.019,[-.087,1.374,-.192],[-.063,1.442,-.184],[.061,1.442,-.184],[.087,1.374,-.192])
  b.line(piping,.004,[-.152,.956,-.303],[-.178,1.213,-.301],[-.147,1.355,-.3],[0,1.378,-.3],[.147,1.355,-.3],[.178,1.213,-.301],[.152,.956,-.303])
  b.line(gold,.003,[-.14,1.128,-.364],[.142,1.128,-.364])
  b.box(gold,[.104,1.105,-.376],[.015,.053,.009],.004,[0,0,-.2])
  // Sewn envelope badge with a heart seal.
  b.box(0xd19459,[0,1.261,-.324],[.15,.101,.012],.009)
  b.box(ivory,[0,1.261,-.33],[.14,.091,.012],.006)
  for(const s of pair) {
    b.line(bronze,.003,[.065*s,1.298,-.337],[0,1.253,-.338])
    b.ball(red,[.011*s,1.25,-.34],[.014,.024,.005],[0,0,-s*.62])
    b.box(ink,[.189*s,1.06,-.2],[.052,.17,.142],.024)
    b.box(piping,[.192*s,1.114,-.2],[.053,.018,.146],.006)
    b.box(rose,[.117*s,1.019,-.368],[.04,.017,.005],.002)
  }
}

function shirt(g,skin) {
  const b=new Atelier()
  b.loft(skin,[[1.365,.106,.092],[1.443,.087,.083],[1.49,.086,.084],[1.555,.086,.084],[1.63,.098,.097]],28,
    ([x,y,z],a,t)=>[x,y,z,.8-.32*t-.13*Math.max(0,Math.cos(a))])
  // A continuous trouser yoke hides the thigh pivots. The shirt tucks under the belt.
  b.loft(navy,[[.792,.023,.038],[.831,.117,.089],[.86,.176,.116],[.9,.197,.131],
    [.94,.197,.138],[.98,.186,.125]],28,undefined,.75)
  b.loft(ink,[[.936,.195,.14],[.94,.199,.144],[.98,.192,.138],[.984,.187,.132]],28,undefined,.74)
  b.line(ink,.0028,[.025,.936,.139],[.025,.897,.131],[.024,.861,.117],[.004,.835,.096])
  b.box(piping,[0,.959,.145],[.091,.052,.012],.005)
  b.box(ink,[0,.959,.152],[.071,.037,.01],.003)
  b.box(0xc4c6dc,[.025,.959,.158],[.035,.008,.006],.002)
  for(const s of pair) {
    b.box(navy,[s*.116,.957,.125],[.023,.069,.019],.004,[0,s*.42,0])
    b.line(ink,.004,[s*.126,.932,.112],[s*.176,.889,.082],[s*.192,.873,.045])
  }
  b.loft(white,[[.94,.165,.11],[.98,.181,.122],[.989,.182,.125],[1.015,.194,.134],
    [1.052,.183,.123],[1.124,.182,.125],
    [1.224,.213,.15],[1.31,.235,.148],[1.373,.245,.125],[1.408,.21,.105],
    [1.435,.119,.089],[1.451,.084,.076]],36,([x,y,z],a,v)=>{
      const fold=.005*sin(9*a+v*1.2)+.003*sin(14*a-v*2)
      const k=fold*(1-v*.9)
      return [x+k*sin(a),y+.008*cos(4*a+v*3)*(1-v),z+k*cos(a),.98+k*15]
    },.92)
  b.line(cool,.003,[0,.984,.128],[0,1.017,.138],[0,1.106,.13],[0,1.237,.154],[0,1.36,.135])
  for(const [y,z] of [[1.012,.136],[1.092,.128],[1.18,.145],[1.27,.154]]) {
    b.ball(0x737eaa,[0,y,z+.004],[.009,.009,.004])
    b.ball(white,[0,y,z+.007],[.006,.006,.003])
  }
  satchel(b)
  for(const s of pair) {
    // Backpack straps follow the shoulder over the top to the pack.
    const strap=[[.182,.958,-.136],[.205,1.008,-.036],[.207,1.065,.05],
      [.175,1.118,.106],[.147,1.2,.145],[.15,1.301,.143],[.163,1.38,.107],
      [.165,1.425,.043],[.16,1.429,-.022],[.16,1.401,-.087],[.16,1.329,-.194]]
    const outer=strap.map(([x,y,z],i)=>[(x-.04)*s,y,z-.014,(x+.04)*s,y,z-.014])
    const top=strap.map(([x,y,z])=>[(x-.04)*s,y,z,(x+.04)*s,y,z])
    b.band(ink,outer)
    b.band(ink,top,.009)
    for (const k of pair) b.line(k===s?piping:navy,.004,
      ...strap.map(([x,y,z])=>[x*s+k*.035,y,z+.003]))
    b.box(0x9292a5,[.152*s,1.191,.154],[.089,.045,.014],.005,[.22,s*.16,s*.14])
    b.box(ink,[.152*s,1.191,.161],[.069,.025,.012],.003,[.22,s*.16,s*.14])
    b.box(rose,[.151*s,1.16,.149],[.042,.01,.009],.003,[.22,s*.16,s*.14])
    // Folded collar, napkin-point lapels and neckerchief.
    b.band(cool,[[s*.105,1.319,.153,s*.11,1.319,.154],[s*.03,1.375,.151,s*.142,1.397,.132],[s*.063,1.475,.07,s*.125,1.431,.066]])
    b.band(white,[[s*.104,1.323,.156,s*.107,1.323,.157],[s*.025,1.379,.155,s*.14,1.399,.137],[s*.056,1.47,.081,s*.12,1.435,.074]],.009)
    b.band(red,[[0,1.343,.165,s*.012,1.391,.164],[s*.069,1.372,.163,s*.067,1.411,.156],[s*.129,1.394,.143,s*.121,1.432,.117],[s*.141,1.424,.057,s*.126,1.446,.039],[s*.095,1.419,-.074,s*.089,1.456,-.069],[0,1.418,-.098,0,1.446,-.109]],.008)
    b.line(rose,.003,[.016*s,1.38,.173],[.084*s,1.397,.166],[.121*s,1.416,.137])
  }
  b.ball(velvet,[0,1.361,.159],[.049,.049,.036])
  b.box(red,[0,1.364,.181],[.077,.069,.055],.016,[.03,-.1,-.12])
  b.line(rose,.004,[-.033,1.374,.201],[0,1.387,.208],[.034,1.379,.199])
  b.finish(g,'Oxford shirt and leather satchel')
  const tie=joint(g,'Neckerchief',0,1.345,.174)
  const silk=new Atelier()
  silk.band(red,[[.071,-.361,0,.072,-.361,0],[.012,-.262,.009,.089,-.273,.008],
    [-.02,-.18,.011,.067,-.179,.01],[-.031,-.099,.013,.042,-.096,.01],
    [-.023,-.021,.012,.027,-.021,.009],[-.022,.01,.008,.023,.01,.008]],.015)
  silk.line(rose,.003,[.006,-.004,.031],[.014,-.102,.027],[.045,-.196,.023],[.057,-.277,.016])
  silk.band(velvet,[[-.07,-.227,-.006,-.069,-.226,-.007],[-.082,-.139,-.004,-.034,-.149,-.007],
    [-.065,-.071,.001,-.006,-.071,.002],[-.029,.012,.002,.021,.005,.002]],.008)
  silk.finish(tie,'Twin silk tails')
  return tie
}

function courtDress(g,skin) {
  const b=new Atelier()
  b.loft(skin,[[1.245,.102,.086],[1.358,.078,.074],[1.539,.095,.088]])
  // Brocade doublet, quilted central placket, gilded ribs and high collar.
  b.loft(plum,[[.842,.185,.116],[.908,.178,.123],[.974,.157,.113],
    [1.042,.147,.109],[1.117,.161,.122,.006],[1.182,.193,.147,.012],
    [1.227,.196,.154,.009],[1.272,.202,.128],[1.312,.18,.105],
    [1.342,.114,.083],[1.363,.082,.078]],28,([x,y,z],a)=>[x,y,z,.84+.14*cos(10*a)])
  b.band(0x67374e,[[0,.906,.132,0,.906,.132],[-.071,1.035,.115,.071,1.035,.115],
      [-.109,1.181,.149,.109,1.181,.149],[-.117,1.22,.161,.117,1.22,.161],
      [-.069,1.273,.131,.069,1.273,.131]],.016)
  for (const s of pair) {
    b.line(gold,.006,[0,.932,.128],[.068*s,1.027,.12],[.1*s,1.151,.144],[.12*s,1.226,.152],[.086*s,1.274,.138])
    b.line(bronze,.004,[.061*s,.964,.116],[.106*s,1.064,.09],[.144*s,1.159,.111],[.17*s,1.228,.091])
    b.line(pale,.006,[0,1.092,.139],[.044*s,1.156,.164],[.134*s,1.202,.151],[.155*s,1.239,.137])
    b.line(gold,.004,[0,1.055,.138],[.049*s,1.128,.15],[.075*s,1.153,.153])
    b.line(pale,.003,[0,1.147,.164],[.022*s,1.187,.178],[0,1.222,.18])
  }
  b.loft(leather,[[.911,.174,.128],[.923,.182,.135],[.99,.167,.124],[.997,.163,.121]],24)
  for(const [h,w,d] of [[.924,.181,.135],[.985,.169,.126]]) {
    b.loft(gold,[[h-.005,w,d],[h,w+.003,d+.003],[h+.005,w,d]])
  }
  b.box(bronze,[0,.952,.136],[.106,.106,.017],.007,[0,0,PI/4])
  b.box(gold,[0,.952,.148],[.09,.09,.012],.005,[0,0,PI/4])
  b.box(wine,[0,.952,.158],[.067,.067,.012],.004,[0,0,PI/4])
  b.jewel([0,.952,.169],.027)
  b.jewel([0,1.181,.177],.014,0x79d5ce)
  // Deep folded red velvet mantle. Its outer ring dips across the chest.
  b.loft((u,v)=>v<.3?velvet:red,[[1.265,.23,.156,.02],[1.273,.26,.168,.018],
    [1.294,.268,.173,.016],[1.319,.245,.159,.008],[1.337,.213,.143],
    [1.33,.201,.133],[1.356,.196,.136,-.01],[1.377,.171,.121,-.017],
    [1.398,.126,.105,-.022],[1.395,.087,.088,-.018],[1.339,.075,.073]],36,([x,y,z],a,v)=>{
      const d=max(0,cos(a)), fold=sin(6*a+v*2)
      return [x,y-.078*d**3*(1-v**1.75)+.018*sin(a*2)*v+.008*fold,z+.005*fold,.91+.13*fold]
    })
  for(const s of pair) {
    const collar=[[0,1.192,.176],[.086*s,1.207,.171],[.168*s,1.243,.143],
      [.23*s,1.262,.092],[.251*s,1.265,.012],[.222*s,1.271,-.079]]
    b.line(gold,.007,...collar)
    b.line(rose,.004,[0,1.222,.191],[.12*s,1.248,.166],[.209*s,1.285,.124],[.256*s,1.299,.047])
    for(let i=0;i<5;i++) {
      const u=i/4
      b.ball(pale,[s*(.052+.12*u),1.186+u*u*.048,.178-.037*u*u],[.007,.007,.006],undefined,8)
    }
    b.ball(bronze,[s*.177,1.26,.141],[.031,.036,.015])
    b.ball(gold,[s*.177,1.26,.15],[.027,.03,.014])
    b.ball(wine,[s*.177,1.26,.161],[.02,.022,.008])
    for(const k of pair) b.ball(pale,[s*.177,1.26,.169],[.005,.019,.003],[0,0,k*.73],8)
  }
  // Central ruby with gold wings and a pendant pearl.
  for(const s of pair) for(let i=0;i<3;i++) {
    b.ball(i===0?pale:gold,[s*(.051-.006*i),1.229-.019*i,.196],[.012,.042-i*.006,.009],[0,0,-s*(.92+i*.31)],10)
  }
  b.jewel([0,1.212,.197],.039)
  b.ball(ivory,[0,1.146,.203],[.009,.016,.008])
  b.band(velvet,[[-.168,1.264,.123,-.16,1.272,.131],
    [-.124,1.25,.154,-.132,1.286,.154],[-.06,1.239,.183,-.057,1.294,.162],
    [.015,1.243,.187,.026,1.308,.153],[.096,1.274,.164,.117,1.326,.133],
    [.164,1.299,.125,.179,1.333,.105],[.209,1.314,.084,.215,1.325,.078]],.013)
  b.line(rose,.004,[-.14,1.28,.151],[-.074,1.289,.169],[0,1.302,.163],[.113,1.322,.138],[.177,1.33,.111])
  b.finish(g,'Mantle, embroidered doublet and brooch')

  const skirt=joint(g,'Pleated overskirt',0,.928,0)
  const hem=new Atelier()
  // Scalloped lower petticoat, crimson and gold borders, ten box pleats.
  const pleat=([x,y,z],a,v)=>{
    const wave=.72*cos(10*a)+.28*cos(20*a)
    const fold=(1-v*.91)*wave
    const tuck=1-.14*clamp((v-.84)/.16)
    return [x*(1+.082*fold)*tuck,y-.022*cos(10*a)*(1-v*.96)-.038*(1-cos(a))*(1-v),z*(1+.083*fold)*tuck,1+.31*fold]
  }
  const rows=[[-.421,.315,.309],[-.409,.324,.316],[-.382,.316,.305],[-.368,.329,.315],[-.353,.334,.318],
    [-.346,.335,.319],[-.335,.332,.316],[-.324,.326,.311],[-.299,.317,.296],[-.29,.314,.294],[-.18,.266,.242],[-.07,.209,.167],[-.01,.182,.135],[.022,.168,.117]]
  const colors=[ivory,ivory,ivory,velvet,gold,pale,plum,plum,bronze,leather,plum,plum,wine,wine]
  hem.loft((u,v,j)=>colors[j],rows,80,pleat)
  // Split, pointed panel at the front.
  for(const [outer,c,z] of [[.009,gold,.005],[0,velvet,.013]]) {
    hem.band(c,[[0,-.356-outer,.363+z,0,-.356-outer,.363+z],
      [-.084-outer,-.257,.299+z,.084+outer,-.257,.299+z],
      [-.064-outer,-.107,.198+z,.064+outer,-.107,.198+z],
      [-.048-outer,0,.14+z,.048+outer,0,.14+z]],.018)
  }
  for(const s of pair) {
    hem.line(gold,.005,[0,-.306,.36],[s*.037,-.249,.33],[0,-.166,.273])
    hem.line(pale,.003,[0,-.268,.346],[s*.015,-.24,.327],[0,-.21,.31])
    for(let i=0;i<2;i++) {
      const a=s*(i+1)*TAU/10
      const p=([height,w,d])=>[w*sin(a),height,d*cos(a)]
      hem.line(gold,.004,p([-.007,.184,.142]),p([-.125,.254,.212]),p([-.253,.322,.307]),p([-.346,.357,.34]))
      hem.ball(gold,p([-.303,.35,.33]),[.012,.023,.01],undefined,8)
    }
  }
  // A raised knee lifts the pleats, petticoat and sewn-on trim together.
  // The two morphs are baked once; only two weights change while walking.
  const skirtMesh=hem.finish(skirt,'Layered brocade')
  const geo=skirtMesh.geometry
  geo.morphTargetsRelative=true
  geo.morphAttributes.position=pair.map(s=>{
    const base=geo.attributes.position, lift=base.clone()
    for(let i=0;i<base.count;i++) {
      const x=base.getX(i), y=base.getY(i), z=base.getZ(i)
      const panel=clamp(1.25-3.8*abs(x-.106*s))*clamp((z+.01)/.134)
      const w=clamp((-y-.034)/.223)*panel
      lift.setXYZ(i,s*.015*w,.042*w,.214*w)
    }
    return lift
  })
  skirtMesh.updateMorphTargets()
  const cape=joint(g,'Windblown cloak',0,1.29,-.008)
  const train=new Atelier()
  const mantle=(u,v)=>{
    const x=2*u-1,a=x*(1.48-.39*v),fold=.017*cos(x*6*PI)+.008*cos(x*11*PI)
    const w=.249+.234*v+fold, d=.156+.29*v+fold
    return [sin(a)*w,.026-v*(1.063-.211*x*x+.029*cos(x*5*PI)),-cos(a)*d-.106*v,.93+fold*8]
  }
  const lengths=[0,.043,.181,.37,.53,.71,.87,.89,.913,.926,.957,.974,.988,1]
  train.grid(48,lengths.length-1,false,(u,v,j)=>mantle(u,lengths[j]),
    (u,v,j)=>[velvet,red,red,red,red,red,velvet,gold,velvet,velvet,velvet,gold,pale,velvet][j])
  for(const s of pair) {
    const edge=lengths.map(l=>mantle((s+1)/2,l).slice(0,3))
    train.line(gold,.009,...edge)
    for(let j=1;j<=3;j++) {
      const point=mantle(.5+s*j/8,.844)
      train.ball(gold,point.slice(0,3),[.014,.029,.014],undefined,8)
    }
  }
  // A matching crown is embroidered into the flowing back panel.
  function stitch(c,r,coords) {
    const path=coords.map(([x,y])=>{
      const [X,Y,Z]=mantle(.5+x,y)
      return [X,Y,Z-.014]
    })
    train.line(c,r,...path)
  }
  for(const s of pair) {
    stitch(gold,.004,[[0,.41],[s*.053,.429],[s*.098,.409],[s*.128,.323],[s*.135,.264],[s*.069,.31],[0,.233]])
    stitch(pale,.003,[[0,.379],[s*.035,.354],[0,.302]])
    stitch(gold,.004,[[0,.445],[s*.057,.46],[s*.094,.439]])
    const [x,y,z]=mantle(.5+s*.135,.264)
    train.ball(pale,[x,y,z-.015],[.013,.013,.01],undefined,8)
  }
  train.finish(cape)
  return {skirt,cape,skirtMesh}
}

function makeLeg(root,girl,s) {
  const hipY=girl?.849:.89, lengths=girl?[.381,.379]:[.403,.398]
  const thigh=joint(root,'Thigh'), shin=joint(root,'Shin'), foot=joint(root,'Foot')
  const [a,b]=lengths
  const trouser=new Atelier(), calf=new Atelier(), shoe=new Atelier()
  trouser.loft(girl?0x352440:navy,[[-a-.054,.004,.006],[-a-.043,.052,.057],[-a,.076,.081],
      [-a+.027,.079,.083],[-a+.05,.073,.082],[-a+.117,.085,.093],[-.13,.093,.103],
      [-.084,.096,.103],[-.038,.09,.093],[.002,.083,.082],[.029,.062,.059],[.045,.004,.006]],20,
      ([x,y,z],angle,h)=>[x,y+.006*cos(3*angle)*sin(8*h),z,.8+.12*cos(angle)])
  if(!girl) {
    trouser.line(piping,.0025,[s*.095,-.085,0],[s*.093,-.145,0],[s*.081,-.313,0],[s*.076,-a,0])

  }
  trouser.finish(thigh)
  if(girl) {
    calf.loft(leather,[[-b-.033,.048,.062],[-b,.056,.068],[-b+.052,.052,.06],
      [-.259,.06,.068,-.005],[-.184,.071,.084,-.011],[-.132,.078,.087,-.007],
      [-.049,.071,.076],[.012,.072,.081],[.032,.057,.063],[.04,.015,.017]])
    calf.loft(wine,[[-.106,.076,.086],[-.077,.087,.09],[-.049,.088,.091]])
    calf.loft(gold,[[-.058,.088,.093],[-.043,.092,.095],[-.036,.089,.093]])
    calf.loft(bronze,[[-.111,.075,.088],[-.102,.079,.091]])
    for(const q of pair) {
      calf.line(gold,.004,[q*.055,-.072,.07],[q*.036,-.141,.071],[q*.023,-.239,.062],[q*.021,-.321,.058])
      calf.line(bronze,.004,[q*.063,-.129,.049],[q*.054,-.223,.045],[q*.03,-.29,.048])
    }
    calf.jewel([0,-.083,.093],.019)
    calf.loft(gold,[[-b+.023,.059,.071],[-b+.038,.058,.07]])
  } else {
    calf.loft(navy,[[-b+.003,.065,.079],[-b+.018,.076,.086],[-b+.033,.077,.086],
      [-b+.053,.069,.078],[-b+.071,.071,.083],[-b+.093,.068,.077],
      [-.188,.072,.086,-.007],[-.133,.077,.089,-.012],[-.06,.077,.082,-.004],
      [-.032,.08,.086],[.004,.076,.082],[.028,.066,.069],[.041,.022,.024]],20,
      ([x,y,z],angle,h)=>[x,y+.004*sin(4*angle)*cos(h*13),z,.92+.09*cos(8*angle)])
    calf.loft(ink,[[-b-.002,.071,.082],[-b+.006,.077,.086],[-b+.023,.078,.087]])
    calf.line(piping,.0025,[s*.076,0,0],[s*.077,-.12,-.008],[s*.072,-.22,-.005],[s*.07,-.38,0])
  }
  calf.finish(shin)
  // A shaped last gives the shoes an instep, toe cap, layered sole and rolled heel.
  const last=(p,angle)=>[p[0]*(1+.13*cos(angle)),p[1],p[2],p[3]]
  shoe.loft(ink,[[-.1,0,0,.052],[-.1,.064,.137,.052],[-.098,.074,.143,.052],[-.086,.076,.146,.052],
    [-.078,.074,.141,.052]],24,last,.73)
  for(let n=0;n<5;n++){
    const z=-.045+n*.048,w=.036+.009*sin(n*PI/4)
    shoe.line(girl?bronze:piping,.003,[-w,-.101,z],[0,-.101,z+.013],[w,-.101,z])
  }
  shoe.loft(girl?bronze:white,[[-.089,.075,.144,.052],[-.084,.078,.147,.052],[-.063,.078,.146,.052],
    [-.056,.073,.142,.052]],24,last,.77)
  shoe.loft(girl?plum:white,[[-.067,.074,.143,.052],[-.05,.075,.141,.05],
    [-.029,.072,.131,.046],[-.016,.069,.117,.036],[-.005,.064,.09,.012],
    [.025,.064,.075,-.006],[.035,.06,.069,-.007],[.036,.046,.058,-.01]],24,last,.84)
  shoe.loft(girl?gold:navy,[[.006,.066,.086,.001],[.025,.067,.085,-.005],[.037,.066,.082,-.005],[.038,.033,.038,-.005]],20)
  shoe.line(girl?gold:red,.005,[-.068,-.036,.111],[-.043,-.023,.137],[0,-.018,.146],[.043,-.023,.137],[.068,-.036,.111])
  if(girl) {
    shoe.jewel([0,-.015,.122],.013)
    shoe.ball(gold,[0,-.057,.184],[.048,.012,.009])
  } else {
    for(let j=0;j<3;j++) shoe.line(navy,.004,
      [-.039,.006-.008*j,.068+.022*j],[0,.012-.008*j,.074+.022*j],[.039,.006-.008*j,.068+.022*j])
    shoe.line(red,.008,[.064*s,-.039,-.046],[.076*s,-.043,.039],[.078*s,-.024,.073])
    shoe.box(red,[0,.019,-.081],[.029,.055,.014],.004)
  }
  shoe.finish(foot)
  return {s,thigh,shin,foot,a,b,hipY}
}

function makeArm(g,girl,s,skin) {
  const shoulder=V(s*(girl?.212:.229),girl?1.267:1.352,0)
  const upper=joint(g,'Upper arm'), lower=joint(g,'Forearm'), hand=joint(g,'Palm')
  const fingers=joint(hand,'Fingers',0,-.079,.012)
  const pointer=joint(hand,'Index',0,-.079,.012), digit=new Atelier()
  const a=girl?.281:.306, b=girl?.257:.266
  const arm=new Atelier(), wrist=new Atelier(), palm=new Atelier(), digits=new Atelier()
  const layer=girl?plum:skin
  arm.loft(layer,[[-a-.045,.007,.008],[-a-.034,.039,.044],[-a,.056,.06],
    [-a+.05,.06,.064],[-.139,.068,.077],[-.09,.07,.079],[0,.064,.063],[.019,.015,.018]],16)
  if (girl) {
    // A two-part pauldron. The overlapping lamellae lift with her upper arm.
    arm.ball(plum,[0,.005,0],[.084,.09,.095])
    arm.loft(0x543343,[[-.168,.078,.085],[-.161,.084,.09],[-.096,.078,.087],
      [-.046,.084,.091],[0,.075,.078],[.039,.032,.036]],20)
    arm.loft(gold,[[-.171,.079,.086],[-.166,.085,.091],[-.155,.085,.091]])
    const drape=([x,y,z],angle,u)=>[x+.008*s,y-.032*max(0,s*sin(angle))*(1-u),z,.91+.18*cos(8*angle)]
    arm.loft(leather,[[-.093,.101,.119],[-.08,.105,.12],[-.048,.104,.119],
      [.016,.094,.11],[.052,.068,.079],[.067,.037,.055],[.075,0,0]],24,drape)
    arm.loft(gold,[[-.097,.104,.12],[-.09,.107,.121],[-.081,.106,.12]],24,
      (pt,angle)=>drape(pt,angle,0))
    arm.line(pale,.005,[s*.032,-.091,.118],[s*.069,-.048,.098],[s*.087,.003,.063],[s*.053,.051,.033])
    arm.ball(gold,[s*.101,-.045,.051],[.013,.023,.014])
    arm.loft(bronze,[[-a+.023,.061,.065],[-a+.037,.061,.066]])
  } else {
    arm.loft(white,[[-.223,.068,.076],[-.219,.083,.098],[-.197,.089,.099],
      [-.169,.085,.095],[-.126,.092,.101],[-.053,.095,.105],[.002,.089,.099],
      [.04,.076,.079],[.055,.057,.06],[.062,.032,.043],[.065,.005,.005]],22,
      ([x,y,z],angle,u)=>[x,y-.012*sin(angle)*s+.005*sin(5*angle+u*2),z,.9+.075*cos(6*angle+u)])
    arm.loft(cool,[[-.229,.081,.093],[-.226,.087,.099],[-.194,.09,.101]],20,
      ([x,y,z],angle)=>[x,y-.012*sin(angle)*s,z])
    arm.loft(white,[[-.221,.088,.1],[-.2,.091,.102]],20,
      ([x,y,z],angle)=>[x,y-.012*sin(angle)*s,z])
    if(s>0) {
      // Small enamel badge.
      arm.ball(0x297881,[s*.067,-.125,.074],[.038,.044,.016],[0,.68,0])
      arm.ball(0x75cfbd,[s*.072,-.125,.079],[.031,.037,.014],[0,.68,0])
      arm.ball(ivory,[s*.079,-.125,.088],[.019,.025,.008],[0,.68,.55])
    }
  }
  arm.finish(upper)
  wrist.loft(layer,[[-b-.014,.03,.037],[-b,.034,.041],[-b+.039,.037,.044],
    [-.162,.044,.049],[-.092,.054,.061],[-.043,.059,.063],[.003,.056,.058],[.028,.041,.044],[.037,.007,.009]],16,
    pt=>girl&&pt[1]<-b+.016 ? [pt[0]*.8,pt[1]+.023,pt[2]*.8] : pt)
  if(girl) {
    wrist.loft(leather,[[-b,.015,.019],[-b,.044,.047],[-b+.015,.047,.053],[-.151,.052,.06],[-.075,.065,.071],[-.066,.069,.074]])
    for(const [h,w,d] of [[-b+.012,.047,.054],[-b+.042,.047,.054],[-.077,.068,.074]]) {
      wrist.loft(gold,[[h-.008,w,d],[h,w+.003,d+.003],[h+.008,w,d]],16)
    }
    for (const k of pair) wrist.line(gold,.003,
      [s*.05,-.183,0],[s*.056,-.14,.026*k],[s*.064,-.094,0])
    wrist.ball(pale,[s*.055,-.136,0],[.007,.022,.015])
  } else if (s===1) {
    wrist.loft(ink,[[-b+.011,.038,.046],[-b+.044,.042,.049]],16)
    wrist.box(gold,[.041,-b+.027,0],[.016,.044,.047],.006)
    wrist.box(0x183543,[.051,-b+.027,0],[.01,.035,.039],.004)
    wrist.line(0x82ead8,.002,[.058,-b+.035,-.007],[.058,-b+.025,.01])
  }
  wrist.finish(lower)
  palm.loft(skin,[[-.092,.016,.037],[-.077,.023,.046],[-.049,.029,.048],
     [-.029,.03,.043],[-.006,.032,.039],[.016,.033,.038],[.019,.019,.026]],14)
  const thumbStart=palm.p.length/3
  palm.ball(skin,[-s*.017,-.054,.044],[.017,.038,.017],[-.51,0,-s*.39])
  palm.ball(skin,[-s*.034,-.078,.057],[.014,.024,.014],[-.18,0,-s*.62])
  for(let j=0;j<4;j++) {
    const l=[.078,.085,.078,.064][j], d=.0117-.0005*j,z=.021-j*.021
    const paint=j===0?digit:digits
    paint.loft(skin,[[-l,.002,.002,z-.001,-s*.016],[-l+.006,d*.79,d*.79,z,-s*.015],
      [-l*.56,d*.92,d*.92,z,-s*.006],[-.011,d,d,z-.001,0],[.01,d,d,z-.002,0]],9)
  }
  const palmMesh=palm.finish(hand)
  // A raised thumb gives the pointing gesture a clear finger-gun silhouette.
  // Bake a joint rotation around the thumb base into one local morph target.
  if(!girl && s===-1) {
    const geo=palmMesh.geometry, base=geo.attributes.position
    const raised=new THREE.Float32BufferAttribute(new Float32Array(base.array.length),3)
    const pivot=V(.009,-.027,.033)
    for(let j=thumbStart;j<base.count;j++) {
      const p=V().fromBufferAttribute(base,j)
      const delta=p.clone().sub(pivot).applyAxisAngle(V(1,0,0),-1.07)
        .applyAxisAngle(V(0,1,0),-.215).add(pivot).sub(p)
      raised.setXYZ(j,delta.x,delta.y,delta.z)
    }
    geo.morphTargetsRelative=true
    geo.morphAttributes.position=[raised]
    palmMesh.updateMorphTargets()
  }
  digits.finish(fingers)
  digit.finish(pointer)
  return {s,shoulder,upper,lower,hand,fingers,pointer,palmMesh,a,b}
}

// Two-link IK, with a pole vector to select which way the elbow or knee bends.
function solve(first,second,start,end,pole,a,b) {
  const axis=end.clone().sub(start)
  const span=max(.0001,axis.length())
  axis.multiplyScalar(1/span)
  const distance=min(a+b-.0001,max(abs(a-b)+.0001,span))
  const center=(a*a-b*b+distance*distance)/(2*distance)
  const height=sqrt(max(0,a*a-center*center))
  const mid=axis.clone().multiplyScalar(center)
    .addScaledVector(pole.addScaledVector(axis,-pole.dot(axis)).normalize(),height)
  end.copy(start).addScaledVector(axis,distance)
  first.position.copy(start)
  second.position.copy(start).add(mid)
  first.quaternion.setFromUnitVectors(down,mid.normalize())
  second.quaternion.setFromUnitVectors(down,end.clone().sub(second.position).normalize())
}

function step(leg,stride,pace,run,girl,shift,hipHeight,turnout,stanceTime,distance) {
  const {s,thigh,shin,foot,a,b}=leg
  const cycle=(stride/TAU+(s>0?.5:0)+.75+.5*stanceTime)%1
  const flight=clamp((cycle-stanceTime)/(1-stanceTime))
  // The planted foot tracks backwards linearly at the actor's speed. In
  // flight it rolls over the toe, then swings past the supporting knee.
  const forward=flight>0 ? -cos(PI*flight) : 1-2*cycle/stanceTime
  const swing=sin(PI*flight)
  const lift=pace*(.084+.115*run)*swing**1.5
  const start=V(s*(girl?.091:.102)+shift,hipHeight,.033*forward*pace)
  const stance=(girl?.111:.136)+.036*turnout
  const toe=pace*((.147+.056*run)*(-forward)**3+(.266+.22*run)*swing*(1-forward))
  const sole=.1*cos(toe)+(toe>0?.182:-.079)*sin(toe)
  const end=V(s*mix(stance,.104,pace),sole+lift,
    .005+s*(.036+.044*turnout)*(1-pace)+forward*distance*pace)
  solve(thigh,shin,start,end,V(.093*s,0,1),a,b)
  foot.position.copy(end)
  foot.rotation.set(toe,s*mix(.095+turnout*.25,.042,pace),0)
}

function smooth(t,a,b) {
  const u=clamp((t-a)/(b-a))
  return u*u*(3-2*u)
}

// Expressive cues use a clock local to the mood. Starting a pose from a
// conversation and pressing the pose button play the same two-beat windup.
function accents(elapsed,girl,m) {
  const beat=(peak,up,down)=>elapsed<peak ? smooth(elapsed,peak-up,peak) :
    1-smooth(elapsed,peak,peak+down)
  const feint=beat(.18,.16,.15)-beat(.39,.13,.17)
  const present=smooth(elapsed,.38,.61)
  const snap=beat(.62,.15,.32)
  const echo=beat(1.22,.13,.26)
  const chuckle=beat(.65,.13,.16)+.84*beat(.86,.105,.19)
  const scheme=smooth(elapsed,.13,.46)
  const pulse=sin(12*elapsed)*(.66+.34*cos(4*elapsed))
  const boast=girl ? 0 : m.pose+m.smug
  const delight=girl ? m.grin : 0
  return {feint,present,snap,echo,chuckle,scheme,pulse,boast,delight}
}

function gesture(arm,girl,neck,eye,t,stride,pace,run,m,talk,contact,handWeight,accent) {
  const {s,shoulder,upper,lower,hand,fingers,pointer,a,b}=arm
  const {feint,present,snap,echo,chuckle,scheme,pulse,boast,delight}=accent
  const lead=s<0
  shoulder.y=(girl?1.267:1.352)+boast*(.036*s*feint+.017*snap+.011*echo)
    +delight*(.016*scheme+.016*chuckle-.004*s*pulse)
  shoulder.z=boast*s*(.027*feint-.015*present)-delight*.018*scheme
  const H=shoulder.y
  const walk=pace*s*cos(stride-.17)
  const wave=sin(9*t), idle=sin(2.3*t+s)
  const swing=.46*walk+.018*idle+.032
  const target=V(s*((girl?.299:.306)+.014*idle),H-(a+b-.028)*cos(swing)+run*(.13+.086*walk),
    .046+(a+b)*sin(swing)+run*.131)
  const aim=V(.01*s,-1,.13+swing+run*.94)
  const pole=V(.33*s,-.27,-1)
  let curl=.15+run*.29, twist=0
  // Targets and finger directions are in chest space, so they track torso turns.
  function reach(w,p,q,elbow=[.9*s,-1,.42],grip=.1,roll=0) {
    if(w<.001)return
    target.lerp(from(p),w)
    aim.lerp(from(q),w)
    pole.lerp(from(elbow),w)
    curl=mix(curl,grip,w)
    twist=mix(twist,roll,w)
  }
  function nearFace(w,x,y,z,dir,roll=0) {
    if(w<.001)return
    const tip=V(x,eye-neck.position.y+y,z).applyQuaternion(neck.quaternion).add(neck.position)
    const d=from(dir).normalize()
    reach(w,tip.addScaledVector(d,-.151).toArray(),dir,[.95*s,-1,.7],.08,roll)
  }
  function hip(w) {
    reach(w,[.229*s,H-.342,.082],[-.55*s,-.73,.18],[s,.05,-.91],.25,-.19*s)
  }
  // Solve the wrist from the index pad. This keeps the steeple together even
  // when the queen rocks her shoulders, without putting her hands over her lips.
  function indexAt(weight,tip,axis,roll,pole) {
    const dir=from(axis).normalize()
    const q=new THREE.Quaternion().setFromUnitVectors(down,dir)
      .multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),roll))
    const pad=V(-s*.018,-.153,.033).applyQuaternion(q)
    reach(weight,tip.sub(pad).toArray(),dir.toArray(),pole,.34,roll)
  }
  if(lead) {
    if(girl) {
      hip(m.smug*.99+m.glasses*.72)
      reach(m.pose,[s*.462,H+.019,.456],[-.9,-.23,.72],[s,-.42,-.68],1.16,.74*s)
    } else if(boast>.001) {
      // Sweep the wrist out in a half-circle, cock the elbow, then either
      // point towards the viewer or frame his cheek with the extended finger.
      reach(boast,[-.352-.076*feint,1.192+.145*feint,.297],
        [-.58,.44+.38*feint,.52],[-1,-.72,-.41],.16,-.92)
      const flick=snap+.68*echo
      reach(m.pose*present,[-.218-.011*flick,H+.029+.051*flick,.406+.124*flick],
        [-.91,-.15+.5*flick,.668],[-1,-.35,-.82],1.13,-1.13)
      if(m.smug>.001) {
        const cheek=V(-.124-.013*echo,eye-neck.position.y-.128+.012*flick,.14)
          .applyQuaternion(neck.quaternion).add(neck.position)
        indexAt(m.smug*present,cheek,[.79-.11*flick,.5+.19*flick,-.23],-.7,[-1,-.71,.21])
      }
    }
    reach(m.wave,[s*(.41+.052*wave),H+.209,.246],[s*(.23+.47*wave),.98,-.08],[s,-1,-.32],.05,s*1.45)
    reach(m.love,[s*.142,H-.148,.221],[.86,.42,-.21],[-1,-1,.04])
    reach(m.bow,[s*.096,H-.197,.313],[.98,.17,-.19])
    if(!girl) {
      reach(m.collar,[s*(.123+.021*sin(t*8)),1.316+.019*sin(t*8),.218],[.72,.54,-.42],[-1,-.79,.7],.76)
      reach(m.laugh,[s*.152,1.079,.194],[.92,-.21,-.15])
      reach(m.shy,[-.252,1.587,-.038],[.29,.59,-.79],[-1,-.56,.16],.36,-.28)
    } else {
      reach(m.shy,[s*.146,1.033,.229],[.94,.08,-.12])
      reach(m.laugh,[s*.138,1.044,.209],[.97,-.06,-.16])
    }
  } else {
    hip(clamp(m.pose+.79*m.wave+.32*m.collar+(girl?0:m.smug)))
    if(girl) reach(m.smug,[s*.283,H-.232,.315],[-.22*s,.71,.64],[1,-1,-.2],.18,-1)
    reach(m.love,[s*.114,H-.221,.243],[-.82,.48,-.24])
    if(girl) {
      nearFace(m.glasses,.01,.006+.011*sin(t*5),.259,[-.44,.83,-.247],.53)
      nearFace(m.shy+.9*m.laugh,.022,-.122,.235,[-.77,.56,-.13],.31)
    } else {
      hip(.6*m.shy+.75*m.laugh)
    }
  }
  reach(m.shock,[s*.355,H+.014,.248],[s*.17,.9,.23],[s,-1,-.25],.04,1.34*s)
  reach(m.cold,[s*(-.045),H-.214+.051*s,.248],[s*(-.94),.14,-.32],[s,-1,.26],.16,-.45*s)
  reach(m.sad,[s*.193,H-.523,.146],[-s*.32,-.94,-.04],[s,-.3,-1],.28)
  const explain=clamp(m.grin+talk*.29*(1-clamp(m.glasses+m.shy+m.love+m.cold+m.shock+m.laugh+m.pose+m.smug+m.collar)))*(1-pace)
  if(!lead) reach(explain,[s*.362,H-.245+.04*wave,.364],[s*.51,.28,.74],[s,-1,-.39],.15,-1.2)
  if(delight>.001) {
    const rub=.004*pulse
    const tip=V(s*(.005+.022*(1-scheme)),1.258+.068*scheme+.012*chuckle+s*rub,.321+rub)
    indexAt(delight,tip,[-.58*s,.804+.036*pulse,.16],-s*3.08,[s*.86,-1,-.11])
  }
  if(contact && girl===lead) {
    reach(handWeight,contact.toArray(),[s*.75,-.62,.015],[s*.24,-.3,-1],.90,1.52)
  }
  solve(upper,lower,shoulder,target,pole,a,b)
  hand.position.copy(target)
  hand.quaternion.setFromUnitVectors(down,aim.normalize())
  hand.rotateY(twist)
  const point=clamp((girl&&!lead ? m.glasses : 0)+(lead ? (girl ? m.pose : boast*present) : 0))
  const grip=mix(mix(curl,2.19,point),.22+.13*pulse,delight)
  if(!girl && lead)arm.palmMesh.morphTargetInfluences[0]=m.pose*present
  fingers.rotation.z=-s*grip
  pointer.rotation.z=-s*mix(curl,.03,clamp(point+delight))
}

export function makeActor(girl=false) {
  const root=new THREE.Group()
  root.name=girl?'Queen':'Traveler'
  const eye=girl?1.64:1.72, hip=girl?.849:.89
  const skin=girl?0xd68f69:0xe2ad89
  const torso=joint(root,'Torso',0,hip,0)
  const rig=joint(torso,'Upper body',0,-hip,0)
  const neck=joint(rig,'Neck',0,eye-.223,0)
  const head=makeHead(girl)
  neck.add(head.root)
  head.root.position.y=eye-neck.position.y+.029
  const {skirt,cape,skirtMesh,tie}=girl?courtDress(rig,skin):{tie:shirt(rig,skin)}
  const arms=pair.map(s=>makeArm(rig,girl,s,skin))
  const legs=pair.map(s=>makeLeg(root,girl,s))
  const m={smug:0,laugh:0,shy:0,shock:0,cold:0,grin:0,sad:0,love:0,glasses:0,collar:0,pose:0,bow:0,wave:0}
  let stride=0, pace=0, run=0, turn=0, speech=0, velocity=0
  let lastMood='',elapsed=0,previousCue=null,outgoing=null
  function update(t,dt,{speed=0,mood='idle',talk=false,strength=1,look=0,handTarget=null,handWeight=1}={}) {
    if(lastMood!==mood)outgoing=previousCue
    elapsed=lastMood===mood ? elapsed+dt : 0
    lastMood=mood
    const blend=1-Math.exp(-min(dt,.12)*12)
    pace=mix(pace,clamp(speed/1.54),blend)
    run=mix(run,clamp((speed-2.31)/1.8),blend)
    turn=mix(turn,look,blend)
    speech=mix(speech,talk?1:0,blend)
    velocity=mix(velocity,speed,blend)
    const stanceTime=.49-.135*run
    const distance=(.254+.16*clamp((velocity-1.54)/2.7))*(girl?.89:1)
    const cadence=min(13.2,PI*stanceTime*max(1.54,velocity)/distance)
    stride=(stride+dt*cadence*(pace>.15?1:pace/.15))%TAU
    for(const k in m) m[k]=mix(m[k],mood===k?strength*(1-.78*pace):0,blend)
    const cue=accents(elapsed,girl,m)
    // Start each flourish at the preceding pose on mood changes. Preserve its
    // anticipation beat even if the previous emote was interrupted mid-sweep.
    if(outgoing && elapsed<.14) {
      const cross=smooth(elapsed,0,.14)
      for(const k of ['present','feint','snap','echo','scheme','chuckle']) {
        cue[k]=mix(outgoing[k],cue[k],cross)
      }
    }
    previousCue=cue
    const {boast,feint,present,snap,echo,delight,chuckle,scheme}=cue
    const clock=t+(girl?1.4:0), breath=sin(clock*2.35), laugh=m.laugh*sin(t*17)
    const sway=sin(clock*1.67)*(1-pace)
    const shift=(girl?-.013:.014)*(1-pace)+.013*sway+.015*pace*sin(stride)-.024*m.pose+.016*m.smug
      +boast*(.032*feint+.062*present+.011*echo)-.021*delight*scheme
    const dip=(.019+.027*run)*pace*cos(stride*2)
    const y=hip+.003*breath-.022*pace-dip+.007*laugh-.036*m.bow-.022*m.shock
      -boast*(.032*abs(feint)+.013*present-.01*snap)+.005*delight*chuckle
    const lean=.009*breath+.018*pace+.125*run+.51*m.bow+.095*m.shy+.071*m.sad
       -.063*m.pose-.084*m.shock-.065*m.smug+.027*laugh
      +boast*(.049*abs(feint)-.043*snap-.023*echo)+delight*(.045*scheme-.02*chuckle)
    const swagger=-.068*pace*cos(stride)+.018*sway+.18*turn+.34*m.pose+.18*m.smug-.11*m.collar
      +boast*(.175*feint+.066*snap-.094*echo)-.085*delight*scheme
    const tilt=(girl?-.019:.018)*(1-pace)-.02*sway+.025*pace*sin(stride)+.069*m.pose-.051*m.collar+.029*m.love
      +boast*(.096*feint+.072*present+.029*echo)-.044*delight*scheme
    torso.position.set(shift,y,0)
    torso.rotation.set(lean,swagger,tilt,'YXZ')
    neck.rotation.set(
      -.59*lean+.075*m.shy+.119*m.sad+.08*m.collar+.036*m.glasses-.134*m.smug-.064*m.laugh
        +.018*breath+.031*speech*sin(t*8.1)+.031*pace*sin(2*stride)
        +boast*(.08*abs(feint)-.112*snap-.081*echo)+delight*(.044*scheme+.037*chuckle),
      turn-.8*swagger+.054*sway+.096*m.collar-.045*m.pose+boast*(.079*feint-.079*echo),
        -.76*tilt+.13*m.shy+(girl?.154:-.071)*m.smug-.091*m.grin+.106*m.love+.029*sin(clock*2.1)
        +boast*(.076*feint+.058*snap-.05*echo)+.138*m.pose*present-.051*delight*scheme,'YXZ')
    if(girl) {
      cape.rotation.set(.011+.028*breath+.12*pace+.17*run-.74*lean,
        .034*sin(t*1.52)-.04*pace*cos(stride),.018*sin(t*1.81)-.72*tilt)
      skirt.rotation.set(-lean+.022*sin(clock)+.025*pace*cos(stride*2),
        -.81*swagger+.086*pace*cos(stride-.58),-.75*tilt+.018*sin(clock*2))
    } else {
      tie.rotation.set(-.033-.021*breath-.067*pace*(1+sin(2*stride))-.16*run-.63*max(0,lean),
        .052*sin(t*2.7),.058*sin(t*2.45)+.172*pace*cos(stride-.32)-.61*tilt
          +boast*(-.14*feint+.142*snap-.073*echo))
    }
    for(const leg of legs)step(leg,stride,pace,run,girl,shift,y,m.pose+m.shock,stanceTime,distance)
    if(girl) {
      for(let i=0;i<2;i++) {
        const knee=legs[i].shin.position
        skirtMesh.morphTargetInfluences[i]=clamp((knee.z-.122)*4.85)
      }
    }
    // The finale shares one world-space target. Each actor transforms it into
    // chest space after leaning, so the wrists stay together through the sway.
    const contact=handTarget && handWeight>0 ?
      rig.worldToLocal(handTarget.clone().add(V(girl?.062:-.062,.048,girl?.019:-.019))) : null
    for(const arm of arms)gesture(arm,girl,neck,eye,t,stride,pace,run,m,speech,contact,clamp(handWeight),cue)
    head.update(t,mood,talk,strength,{stride,pace,run,elapsed})
  }
  update(0,0)
  return {root,head,update}
}
