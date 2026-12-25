import * as THREE from 'three'
import {face} from './face.js'
import {hair} from './hair.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Head-space dimensions below in millimetres. The eyes are on y = 0, facing +Z.
const V = (x=0, y=0, z=0) => new THREE.Vector3(x, y, z)
const { sin, cos, max, min, abs, PI, exp, pow } = Math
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

const gold=0xffbd45, apricot=0xe2802b, cream=0xffed98, brass=0x944022
function ears(girl,parent) {
  const shape=new Sculpt(), rings=[]
  for(const s of [-1,1]) {
    if(!girl) {
      shape.ball(s*203,-36,-8,38,57,28,0xc68f71,-s*.19,16)
      shape.ball(s*214,-32,12,19,36,10,0x984e37,-s*.12)
      shape.ball(s*210,-46,20,11,20,8,0xcc8f74,-s*.69)
      shape.path([[199*s,-8,20],[225*s,-4,16],[227*s,-26,22],[216*s,-48,23]],4,0xdb9d81)
      continue
    }
    // The curved rim folds around a dark ochre bowl. Each side is a single
    // closed swept shell rather than a cone attached to the cheek.
    const earPoint=(u,v)=>{
      const a=tau*u
      const x=171+281*v
      const radius=78*pow(max(.0001,1-v),.8)*(.84+.44*sin(v*PI))
      const y=-42+103*v+14*sin(2*PI*(v-.46))
      const z=4-44*v+29*cos(a)*pow(1-v,.55)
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
      const r=i===0?26:19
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
    const framePt=(x,y)=>[s*x,y-20,237-.00152*x*x]
    const loop=[[26,36],[97,44],[166,40],[180,26],[174,-38],[159,-54],
      [87,-59],[45,-49],[34,-29],[21,16]].map(a=>framePt(...a))
    glasses.path(loop,3.65,(x,y)=>rgb(0x885138).lerp(rgb(0x321e20),sat(.66+.014*y)),52,8,true)
    // Warm bronzed inner rim and a narrow catchlight on the clear lens.
    glasses.path([[30,32],[83,37],[153,36],[170,32]].map(a=>framePt(...a)),1.35,0xd69965,18,6)
    const glimmer=(x,y)=>{const a=framePt(x,y);a[2]+=1;return a}
    glasses.path([glimmer(131,29),glimmer(151,25),glimmer(158,17)],1.45,0xffe3c8,8)
    glasses.path([glimmer(154,32),glimmer(161,29),glimmer(165,25)],1,0xfffcf3,6)
    glasses.path([[20,33],[46,41],[132,42],[184,34]].map(a=>framePt(...a)),4,0x452328,24)
    glasses.path([[s*178,10,190],[s*200,13,119],[s*215,10,42],[s*233,-2,-5]],6,0x3a1d30,15)
    glasses.ball(s*179,10,191,6,6,6,cream)
    glasses.path([[s*183,13,165],[s*188,13,155],[s*192,13,142]],6.6,gold,5)
    glasses.path([[45,-49],[82,-59],[139,-58],[157,-54]].map(([x,y])=>{
      const a=framePt(x,y)
      a[2]+=3.9
      return a
    }),1.3,0xf2b76b,16,5)
    // Small lower canines point up from the corners of her smile.
    pieces.grid(18,12,(u,t)=>{
      const r=16*pow(.001+1-t,.74), x=s*(91+6*t-5*t*t)
      const y=-228+49*t
      return V(x+r*sin(tau*u),y,165+r*cos(tau*u)+33*t-6*t*t)
    },(u,t)=>rgb(0xca6315).lerp(rgb(0xffefab),sat(t*1.5+.21)))
    pieces.ball(s*91,-228,165,16,6,15,0xe5a83a)
  }
  glasses.path([[-23,4,236],[0,6,240],[23,4,236]],5,0x583026)
  const ivory=pieces.build(parent,'Ivory')
  const frames=glasses.build(parent,'Spectacles')
  frames.castShadow=false
  // Brief glint on the metal hinge as she reveals her plan.
  const star=new THREE.Shape()
  for(let i=0;i<=8;i++){
    const angle=i*PI/4,r=i%2?.21:1
    const x=sin(angle)*r,y=cos(angle)*r*1.28
    if(!i)star.moveTo(x,y)
    else star.lineTo(x,y)
  }
  const pin=new THREE.Mesh(new THREE.ShapeGeometry(star),new THREE.MeshBasicMaterial({
    color:0xfffbd7,side:THREE.DoubleSide,depthWrite:false,transparent:true
  }))
  pin.name='Glint'
  pin.position.set(158,16,213)
  frames.add(pin)
  return {frames,pin,ivory}
}

// Freestanding coronet. Its pivot stays at the bottom rim, so the entire
// object can be reparented from one character to the other.
function coronet(parent) {
  const crown=new THREE.Group()
  crown.name='Coronet'
  crown.position.set(0,.196,.009)
  crown.rotation.set(-.048,.06,.137)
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
  root.scale.setScalar(.89)
  root.position.z=-.009
  root.add(model)
  const paint=face(model,girl), coiffure=hair(girl,model,Sculpt)
  const {outer,rings}=ears(girl,model)
  const pigment=outer.geometry.attributes.color
  const warm=rgb(0xff5448)
  const original=girl?pigment.array.slice():null
  let blush=0
  const spectacles=girl ? regalia(model) : null
  const crown=girl ? coronet(root) : null
  let last=-1
  const p={blink:0,shock:0,smug:0,shy:0,laugh:0,happy:0,sad:0,cold:0,look:0,wink:0,talk:0,pout:0,evil:0,flick:0}
  function update(t,mood='idle',talk=false,strength=1,motion={}) {
    const dt=last<0?1:sat(t-last)
    last=t
    const {stride=0,pace=0,run=0}=motion
    const phase=t+(girl?.813:0)
    const coef=1-exp(-dt*13)
    const match=(...states)=>states.includes(mood)?sat(strength):0
    const set=(key,target)=>{p[key]=mix(p[key],target,coef)}
    const age=motion.elapsed??phase
    const laugh=match('laugh')
    const tease=girl?0:match('smug','pose')
    const bump=(when,duration)=>bell((age-when)/duration)
    set('flick',(bump(.16,.075)-bump(.36,.07)+.65*bump(1.16,.095))*tease)
    set('evil',girl?match('grin')*(.32+.68*sat((age-.17)/.36)):0)
    set('shock',match('shock'))
    set('shy',match('shy','love'))
    set('smug',max(match('smug','pose','collar'),girl?0:.045*match('idle')))
    set('sad',match('sad','bow'))
    set('laugh',laugh)
    set('cold',match('cold','glasses'))
    set('happy',max(.65*match('grin','love','laugh','wave'),.24*match('pose')))
    set('wink',max(match('wave')*sat(.12+2*sin(phase*4)),tease*sat((age-.47)*19)*sat((.95-age)*23)))
    set('pout',girl?0:max(match('collar'),match('pose')*sat((age-.4)*9)*sat((1.22-age)*12)))
    p.blink=sat((.092-abs(phase%3.95-2.17))/.068)
    p.look=Math.round((girl?-6:8)*(.58+.42*Math.tanh(sin(phase*1.67)*7))+11*p.smug-7*p.shy-8*p.evil)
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
      const twitch=(bump(.63,.085)+.7*bump(.88,.09))*p.evil
      outer.scale.y=1+.038*sin(phase*4)+.2*p.shock-.08*p.shy+.2*twitch
      rings.forEach((ring,i)=>{
        ring.position.y=ring.userData.anchorY*outer.scale.y
        ring.rotation.x=.09*sin(phase*4+i)+.34*swing
        ring.rotation.z=.05*sin(phase*3+i)+.11*swing
      })
      const {frames,pin,ivory}=spectacles
      ivory.position.y=3*p.evil-5*p.talk-7*p.shock
      ivory.position.z=-2*p.talk+3*p.evil
      frames.position.y=match('glasses')*(8+6*sin(5*phase))
      const flash=p.evil*bump(.69,.14)+match('glasses')*bump(.5,.12)
      pin.visible=flash>.025
      if(pin.visible) {
        pin.scale.setScalar(32*flash)
        pin.rotation.z=(age-.69)*3+.2
        pin.material.opacity=sat(2*flash)
      }
    }
  }
  update(0)
  return {root,update,crown}
}

