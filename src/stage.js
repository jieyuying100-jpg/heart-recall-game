import * as THREE from 'three'
import {makeActor} from './actors.js'
import {makeWorld} from './world.js'
import {confetti} from './effects.js'
import {scenes,endings,score,endingIndex} from './story.js'
const {sin,cos,atan2,abs,hypot,min,max,exp,PI}=Math
const {clamp,lerp}=THREE.MathUtils
const V=(x,y,z)=>new THREE.Vector3(x,y,z)
const wrap=a=>atan2(sin(a),cos(a))
const stations=[[1.2,3.5,.1],[4.8,1.5,.35],[4.8,-3.5,-.25],[3.1,-6.6,.72],[0,-9,.07]]
const aim=(a,b)=>atan2(b.x-a.x,a.z-b.z)
const personTurn=(person,angle,dt)=>{
  person.rotation.y+=wrap(angle-person.rotation.y)*(1-exp(-dt*13))
}
export function createStage({root,marker,stick,stickPad,quality}){
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(50,1,.04,120)
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'})
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=THREE.PCFSoftShadowMap
  const canvas=renderer.domElement
  canvas.setAttribute('aria-label','樱花庭院 · 拖动转向')
  root.appendChild(canvas)
  const sun=new THREE.DirectionalLight(0xffeedb,2)
  sun.position.set(-6,12,8)
  sun.castShadow=true
  Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:.1,far:46})
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.mapSize.set(2048,2048)
  sun.shadow.bias=-.0004
  sun.shadow.normalBias=.016
  const rim=new THREE.DirectionalLight(0xffedf9,1.06)
  rim.position.set(4,4,-7)
  scene.add(new THREE.HemisphereLight(0xfff6fa,0xf3c2dc,1.85),sun,rim)
  const world=makeWorld(scene)
  const particles=confetti(scene)
  const hero=makeActor(false),king=makeActor(true)
  const boy=hero.root,girl=king.root,p=boy.position,q=girl.position
  scene.add(boy,girl)
  // Soft grounding even in battery-saver mode, when the shadow map is off.
  const shade=document.createElement('canvas')
  shade.width=shade.height=96
  const ctx=shade.getContext('2d'),g=ctx.createRadialGradient(48,48,0,48,48,47)
  g.addColorStop(0,'#53233888');g.addColorStop(.65,'#61234544');g.addColorStop(1,'#54243200')
  ctx.fillStyle=g;ctx.fillRect(0,0,96,96)
  const mat=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shade),transparent:true,depthWrite:false})
  for(const actor of [boy,girl]){
    const s=new THREE.Mesh(new THREE.PlaneGeometry(1.08,.72),mat)
    s.rotation.x=-PI/2;s.position.y=.027;actor.add(s)
  }
  const crown=king.head.crown,rest=crown.position.clone()
  function coronation(on){
    const owner=on?hero:king
    if(crown.parent===owner.head.root)return
    owner.head.root.add(crown)
    crown.position.copy(rest)
    if(on)crown.position.y+=.012
  }
  let W,H,aspect,portrait,compact
  function resize(){
    W=innerWidth;H=innerHeight;aspect=W/H;portrait=aspect<=1.1;compact=H<=600&&!portrait
    camera.aspect=aspect
    renderer.shadowMap.enabled=quality
    renderer.setPixelRatio(min(devicePixelRatio,quality?1.85:1,Math.sqrt((quality?2800000:950000)/(W*H))))
    renderer.setSize(W,H)
    camera.updateProjectionMatrix()
  }
  resize()
  addEventListener('resize',resize)
  const keys=new Set()
  let drag=null,joystick=null,jx=0,jz=0,yaw=0,elev=.25,dist=3.6,mode='',phase=0,act=0,t=0,menuTime=0
  let goal=V(),bump=0,across=0,run=null,paused=false,lookGoal=null,emote=0,turn=0
  let prev=performance.now(),encore=null
  // Use the projected bone, so each hit area follows its actor at any aspect ratio.
  function hitActor(x,y){
    for(const actor of [hero,king]){
      const eye=actor.head.root.getWorldPosition(V())
      const toe=eye.clone()
      toe.y=.63
      eye.project(camera)
      toe.project(camera)
      if(eye.z>1||eye.z<0)continue
      const h=max(55,(eye.y-toe.y)*.5*H)
      const dx=(x-(.5+eye.x*.5)*W)/h,dy=(y-(.5-eye.y*.5)*H)/h
      if(abs(dx)<.36&&dy>-.39&&dy<.98)return actor
    }
  }
  function strike(){
    if(active())emote=2.25
  }
  const active=()=>!paused&&mode==='walk'
  function straighten(){
    if(active())lookGoal=aim(p,q)
  }
  function resetStick(){
    jx=jz=0;joystick=null;stickPad.style.translate='0 0'
  }
  function release(){
    resetStick()
    drag=null;keys.clear()
  }
  addEventListener('blur',release)
  document.addEventListener('visibilitychange',release)
  addEventListener('keydown',e=>{
    if(!active()||e.metaKey||e.altKey||e.ctrlKey)return
    const k=e.key.toLowerCase()
    if(['w','a','s','d','shift','arrowleft','arrowright','arrowup','arrowdown'].includes(k)){
      if(!e.repeat)keys.add(k)
      e.preventDefault()
    }
    if(k==='f'&&!e.repeat)straighten()
    if(k==='q'&&!e.repeat)strike()
  })
  addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
  canvas.addEventListener('pointerdown',e=>{
    if(!paused&&mode==='menu'){
      const actor=hitActor(e.clientX,e.clientY)
      if(actor)encore={time:0,first:actor}
      return
    }
    if(!active()||drag)return
    canvas.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,travel:0};lookGoal=null
  })
  canvas.addEventListener('pointermove',e=>{
    if(!active()||drag?.id!==e.pointerId)return
    drag.travel+=hypot(e.clientX-drag.x,e.clientY-drag.y)
    yaw=wrap(yaw+(e.clientX-drag.x)*.0055)
    elev=clamp(elev+(e.clientY-drag.y)*.004,-.12,.91)
    drag.x=e.clientX;drag.y=e.clientY
  })
  canvas.addEventListener('wheel',e=>{
    if(active())dist=clamp(dist+e.deltaY*.0025,2.35,5.2)
  },{passive:true})
  function moveStick(e){
    const box=stick.getBoundingClientRect(),r=box.width*.365
    const x=e.clientX-box.left-box.width/2,y=e.clientY-box.top-box.height/2
    const m=max(r,hypot(x,y));jx=x/m;jz=-y/m
    stickPad.style.translate=jx*r+'px '+(-jz*r)+'px'
  }
  stick.addEventListener('pointerdown',e=>{
    if(!active()||joystick!==null)return
    stick.setPointerCapture(e.pointerId);joystick=e.pointerId;moveStick(e)
  })
  stick.addEventListener('pointermove',e=>{if(e.pointerId===joystick)moveStick(e)})
  for(const type of ['pointerup','pointercancel','lostpointercapture']){
    stick.addEventListener(type,e=>{if(e.pointerId===joystick)resetStick()})
    canvas.addEventListener(type,e=>{
      if(e.pointerId!==drag?.id)return
      if(type==='pointerup'&&drag.travel<9&&active()&&hitActor(e.clientX,e.clientY)===hero)strike()
      drag=null
    })
  }
  function change(state,restore){
    run=state;mode=run?.stage||'menu';phase=0;emote=0;lookGoal=null;encore=null
    release()
    const idx=run?run.answers.length-Number(mode==='reply'||mode==='end'):0
    act=idx
    const [x,z,a]=stations[idx]
    turn=a;goal.set(x,0,z)
    if(mode==='menu'){
      p.set(-.452,0,4.54);q.set(.452,0,4.47);turn=0;menuTime=0
      boy.rotation.y=-.075;girl.rotation.y=-.066
    }else if(mode==='walk'){
      if(!idx){
        p.set(-1.25,0,8);q.copy(goal)
        girl.rotation.y=PI-aim(q,p)
      }
      yaw=aim(p,goal);elev=.245;dist=3.6
      if(restore?.length===8&&restore.every(Number.isFinite)){
        const [px,pz,qx,qz,angle,pitch,d,rot]=restore
        p.set(clamp(px,-12,12),0,clamp(pz,-12,13));q.set(qx,0,qz)
        yaw=angle;elev=pitch;dist=d;girl.rotation.y=rot
      }else if(idx&&(q.distanceTo(goal)>6.9||restore===true)){
        const [lx,lz,la]=stations[idx-1]
        p.set(lx-.96*cos(la),0,lz+.96*sin(la));q.copy(goal)
        yaw=aim(p,q)
      }
      boy.rotation.y=PI-yaw
    }else{
      q.copy(goal);p.set(x-.94*cos(a)+.07*sin(a),0,z+.94*sin(a)+.07*cos(a))
      boy.rotation.y=a+.46;girl.rotation.y=a-.44
      if(mode==='end'){
        const {affection,chaos}=score(run.answers)
        across=endingIndex(affection,chaos)
        turn=.02
        p.set(-.45,0,4.48);q.set(.45,0,4.4)
        boy.rotation.y=turn+.15;girl.rotation.y=turn-.25
      }
    }
    coronation(mode==='end'&&across===0)
  }
  function collide(x,z){
    let hit=false
    for(let pass=0;pass<2;pass++){
      for(const o of [...world.obstacles,{x:q.x,z:q.z,r:.25}]){
        const r=o.r+.32,dx=x-o.x,dz=z-o.z,m=hypot(dx,dz)
        if(m<r){
          hit=true
          x=o.x+(m?dx/m:1)*r
          z=o.z+(m?dz/m:0)*r
        }
      }
    }
    if(hit||abs(x)>12||z>13||z< -12)bump=.82
    p.set(clamp(x,-12,12),0,clamp(z,-12,13))
  }
  const has=(...codes)=>codes.some(code=>keys.has(code))?1:0
  function walk(dt){
    if(lookGoal!==null){
      yaw+=wrap(lookGoal-yaw)*(1-exp(-dt*10))
      if(abs(wrap(lookGoal-yaw))<.02)lookGoal=null
      elev=lerp(elev,.245,1-exp(-dt*10))
    }
    const distance=q.distanceTo(goal)
    const walkSpeed=distance>.01?min(distance/dt,2.25):0
    if(walkSpeed){
      personTurn(girl,PI-aim(q,goal),dt)
      q.lerp(goal,min(1,walkSpeed*dt/distance))
    }else personTurn(girl,PI-aim(q,p),dt)
    const right=has('d','arrowright')-has('a','arrowleft')+jx
    const forward=has('w','arrowup')-has('s','arrowdown')+jz
    const m=hypot(right,forward)
    let speed=0
    bump-=dt;emote-=dt
    if(m>.07){
      const dx=(sin(yaw)*forward+cos(yaw)*right)/m
      const dz=(-cos(yaw)*forward+sin(yaw)*right)/m
      speed=(has('shift')||hypot(jx,jz)>.88?4.2:2.5)*min(1,m)
      personTurn(boy,atan2(dx,dz),dt)
      collide(p.x+dx*speed*dt,p.z+dz*speed*dt)
      emote=0
    }else if(emote>0)personTurn(boy,-yaw,dt)
    hero.update(t,dt,{speed,mood:emote>1.96?'collar':emote>0?'pose':bump>0?'collar':'idle'})
    king.update(t,dt,{speed:walkSpeed,mood:walkSpeed?'idle':emote>0&&emote<1.84?'grin':phase%6<1.1?'wave':'idle'})
    const d=dist*cos(elev)
    const posing=clamp(min(emote,2.25-emote)*3,0,1)
    const offset=portrait?1.08-.55*posing:1.32-.36*posing
    const eye=V(p.x-d*sin(yaw)+offset*cos(yaw),1.28+dist*sin(elev),p.z+d*cos(yaw)+offset*sin(yaw))
    // Contract against obstacles behind the player rather than going through a trunk or fountain.
    const center=V(p.x,1.34,p.z)
    for(const o of world.obstacles){
      const dx=eye.x-p.x,dz=eye.z-p.z,ax=o.x-p.x,az=o.z-p.z
      const along=clamp((dx*ax+dz*az)/(dx*dx+dz*dz),0,1)
      const gap=hypot(ax-dx*along,az-dz*along)
      if(gap<o.r+.1&&along>.01){
        const limit=along-Math.sqrt((o.r+.1)**2-gap**2)/hypot(dx,dz)
        eye.lerp(center,1-clamp(limit,.19,1))
      }
    }
    eye.y=max(1.64,eye.y)
    camera.position.copy(eye)
    camera.lookAt(p.x+.52*sin(yaw)+.53*offset*cos(yaw),1.15,p.z-.52*cos(yaw)+.53*offset*sin(yaw))
    camera.clearViewOffset();camera.fov=portrait?64:50;camera.updateProjectionMatrix();camera.updateMatrixWorld()
    const h=q.clone();h.y=2.21;h.project(camera)
    const on=h.z<1&&h.z>0&&abs(h.x)<.94&&h.y<.77&&h.y>-.77
    const delta=wrap(aim(p,q)-yaw)
    marker(on,clamp(W*(on?.5+.5*h.x:delta>=0?.945:.055),32,W-32),clamp(H*(on?.5-.5*h.y:.5),min(H*.34,116),H-65),p.distanceTo(q),distance>.05,delta)
  }
  function closeup(dt){
    const menu=mode==='menu',end=mode==='end',ask=mode==='ask'
    const shot=menu||end
    menuTime+=dt
    let moods
    let close=0
    if(menu){
      const cycle=menuTime%10
      moods=[cycle<3.6?'smug':cycle<5.9?'pose':cycle<7.25?'collar':cycle<8.65?'idle':'smug',
        cycle<3.55?'grin':cycle<5.2?'glasses':cycle<6.9?'shy':cycle<8.23?'cold':'grin']
      if(encore){
        const sec=encore.time+=dt
        const leads=encore.first===hero
        close=1.0-exp(-sec*6)
        close*=clamp((3.55-sec)*2,0,1)
        moods=leads?
          [sec<.24?'idle':sec<1.95?'pose':'smug',sec<.68?'glasses':'grin']:
          [sec<.58?'smug':sec<1.85?'shock':'collar',sec<.32?'cold':'grin']
        if(sec>=3.55){encore=null;menuTime=0}
      }
    }
    else if(end)moods=endings[across].mood
    else if(ask)moods=[['smug','pose','collar','shock','shy'][act],['glasses','smug','shy','cold','love'][act]]
    else moods=scenes[act].opts[run.answers[act]].slice(4,6)
    const speaking=!shot&&phase>0.1&&phase<3.5
    const handTarget=end&&across===0?V(0,.89,4.62):null
    const handWeight=clamp(phase*1.45,0,1)
    hero.update(t,dt,{mood:moods[0],look:shot?.13:.1,talk:false,handTarget,handWeight})
    king.update(t,dt,{mood:moods[1],look:shot?.02:-.12,talk:speaking,handTarget,handWeight})
    const mid=p.clone().lerp(q,.5)
    const slight=sin(t*.51)*.019,angle=turn+slight
    const positionX=menu?(portrait?.49:.653):end&&!portrait?(compact?.728:.686):.5
    const viewHeight=menu?(portrait?max(2.7,1.88/aspect):max(1.64,3.13/aspect))
      :end?(portrait?max(3,1.96/aspect):max(1.84,(compact?3.52:3.3)/aspect))
      :portrait?max(3.06,2/aspect):max(1.97,2.68/aspect)
    const aimY=menu?(portrait?.46:.43):end?(portrait?.3:.387):portrait?.31:compact?.319:.335
    const height=viewHeight*(1+exp(-phase*4)*.045)*(1+close*(portrait?.078:.061))
    const fov=menu?43:portrait?54:42
    const range=height/(2*Math.tan(fov*PI/360))
    const eyeY=1.685
    camera.position.set(mid.x+sin(angle)*range,eyeY+(menu?.11:.056)+sin(t*.7)*.016,mid.z+cos(angle)*range)
    camera.lookAt(mid.x,eyeY,mid.z)
    camera.fov=fov
    camera.setViewOffset(W,H,(.5-positionX)*W,(.5-aimY)*H,W,H)
    camera.updateProjectionMatrix()
  }
  function frame(now){
    requestAnimationFrame(frame)
    if(document.hidden||paused){prev=now;return}
    const dt=clamp((now-prev)/1000,.001,.1);prev=now
    t+=dt;phase+=dt
    if(active())walk(dt);else closeup(dt)
    const romance=mode==='menu'||(mode==='end'&&across<=1)||
      (mode==='reply'&&scenes[act].opts[run.answers[act]][1]>0)
    particles(p,q,mode,turn,phase,romance)
    world.update(t,dt,camera)
    renderer.render(scene,camera)
  }
  change(null)
  requestAnimationFrame(frame)
  return {
    change,straighten,
    canTalk:()=>active()&&q.distanceTo(goal)<.05&&p.distanceTo(q)<2.12,
    moving:()=>q.distanceTo(goal)>=.05,
    save:()=>[p.x,p.z,q.x,q.z,yaw,elev,dist,girl.rotation.y],
    pause(value){paused=value;release()},
    quality(value){quality=value;resize()},
    release,
    pose:strike
  }
}
