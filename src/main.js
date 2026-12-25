import {skinsReady} from './face.js'
import {createStage} from './stage.js'
import {newRun,choose,confirm,valid,score,undo,scenes,endings,endingIndex} from './story.js'
import {icon,addIcons} from './icons.js'
import music from './garden.mp3'

const $=id=>document.getElementById(id)
const show=(id,visible)=>$(id).hidden=!visible
const txt=(id,value)=>$(id).textContent=value
const toggle=(id,fn)=>$(id).addEventListener('click',fn)
const audio=new Audio(music)
audio.loop=true;audio.volume=.38
const key='heart-recall-v2'
let data={}
try{data=JSON.parse(localStorage.getItem(key))||{}}catch{}
let draft=valid(data.draft)?data.draft:null
let found=new Set(Array.isArray(data.found)?data.found.filter(n=>Number.isInteger(n)&&n>=0&&n<=3):[])
let sound=data.sound!==false,quality=data.quality!==false
let run=null,stage,toastTimer,unlockTime=0,hasInteracted=false,blocked=false
const panel=$('panel')
function persist(){
  try{localStorage.setItem(key,JSON.stringify({draft,found:[...found],sound,quality}))}
  catch{blocked=true}
}
function checkpoint(){
  if(run&&run.stage!=='end'){
    draft={...run,answers:run.answers.slice(),location:run.stage==='walk'?stage.save():null}
    persist()
  }
}
function toast(str,duration=2250){
  clearTimeout(toastTimer);txt('toast',str)
  $('toast').classList.toggle('on',!!str)
  if(str)toastTimer=setTimeout(()=>toast(''),duration)
}
function updateMusic(){
  $('sound').innerHTML=icon(sound?'sound':'muted')
  $('sound').title=sound?'关闭音乐':'打开音乐'
  $('sound').setAttribute('aria-pressed',String(sound))
  if(sound&&!document.hidden&&hasInteracted){
    if(audio.paused)audio.play().catch(()=>{})
  }else audio.pause()
}
function toggleSound(){
  sound=!sound;hasInteracted=true;updateMusic();persist()
}
function modal(title,contents){
  stage.pause(true)
  panel.querySelector('h2').textContent=title
  $('content').replaceChildren()
  for(const node of contents){
    if(typeof node==='string')$('content').insertAdjacentHTML('beforeend',node)
    else $('content').append(node)
  }
  if(!panel.open)panel.showModal()
  panel.scrollTop=0
  $('close').focus({preventScroll:true})
}
function dismiss(){panel.close();stage.pause(false)}
panel.addEventListener('cancel',e=>{e.preventDefault();dismiss()})
panel.addEventListener('click',e=>{
  if(e.target===panel){
    const {top,bottom,left,right}=panel.getBoundingClientRect()
    if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)dismiss()
  }
})
function button(label,fn,cls=''){
  const b=document.createElement('button')
  b.innerHTML=label;b.className=cls;b.onclick=fn
  return b
}
function group(cls,...nodes){
  const div=document.createElement('div');div.className=cls
  div.append(...nodes)
  return div
}
function instructions(){
  modal('庭院漫游指南',[
   '<article><h3>'+icon('pin')+'找到天王</h3>跟着爱心走近天王，等她停下再互动。点爱心或上方地名可转向她。每次聊完，她都会换个地方等你。</article>',
   '<article><h3>'+icon('play')+'电脑与手机</h3>电脑用 <b>WASD</b> 或方向键移动，按住 <b>Shift</b> 跑步。拖动转向，滚轮调远近，<b>E</b> 互动，<b>F</b> 找人，<b>Q</b> 摆姿势。<br>手机用左下摇杆，推到底奔跑。右侧滑动转向，点「互动」对话。轻点刀疤男可以耍宝。</article>',
   '<article><h3>'+icon('undo')+'一次心动撤回</h3>每局能重选一次。最后一句说出口后，点「查看结局」之前还能反悔。好感度和精神污染共同决定四种结局。</article>',
   group('actions',button('知道了',dismiss,'main'))
  ])
}
function profiles(){
  modal('角色档案',[
    '<article><h3>'+icon('heart')+'刀疤男 · 23 岁</h3>王国见习邮差，负责把信送到，顺便把自己也送到。每次碰壁先整理领巾，声称是墙主动靠近的。<small>口头禅　「我没迷路。我在等你来指路。」</small></article>',
    '<article><h3>'+icon('crown')+'哥布林天王5.0 · 25 岁</h3>掌管樱花庭院的女王。拒绝过四次王室相亲，刚更新了第五版择偶标准。表情管理满分，耳朵保密性为零。<small>未公开条款　「来信的人最好亲自送。」</small></article>',
    '<small>回到主菜单，点一点两位主角，看看谁先绷不住。</small>',
    group('actions',button('收起档案',dismiss))
  ])
}
function gallery(){
  modal('结局图鉴　'+found.size+' / 4',endings.map((e,i)=>
    '<article><h3>'+icon(found.has(i)?['heart','crown','book','ghost'][i]:'star')+(found.has(i)?e.name:e.kind+'结局 · 未解锁')+'</h3>'+(found.has(i)?e.body:'<small>'+e.hint+'</small>')+'</article>'))
}
function settings(){
  modal('游戏设置',[
    group('row','背景音乐',button(sound?'已开启':'已关闭',()=>{toggleSound();settings()})),
    group('row','画质',button(quality?'高清 · 开启阴影':'流畅 · 关闭阴影',()=>{
      quality=!quality;stage.quality(quality);persist();settings()
    })),
    '<article><small>'+(blocked?'浏览器限制了本地存档，本次游玩仍可继续。':'剧情和已解锁结局保存在当前浏览器。')+' 如果画面卡顿，可以切换到流畅模式。</small></article>',
    group('actions',button('完成',dismiss,'main'))
  ])
}
function pause(){
  modal('暂停一下',[group('stack',
    button('继续游戏',dismiss,'main'),
    button('玩法说明',instructions),
    button('游戏设置',settings),
    button('保存并回主菜单',()=>{checkpoint();dismiss();mainMenu()})
  )])
}
function mainMenu(){
  run=null;toast('');stage.change(null)
  show('menu',true);show('tools',true);show('stats',false);show('pause',false)
  show('walk',false);show('dialog',false);show('ending',false)
  show('resume',!!draft);$('start').classList.toggle('main',!draft)
  $('start').innerHTML=icon('heart')+(draft?'重新开始':'开始游戏')
  txt('count',found.size+'/4')
}
function start(fresh){
  if(panel.open)dismiss()
  run=fresh?newRun():{...draft,answers:draft.answers.slice()}
  hasInteracted=true;updateMusic()
  refresh(!fresh?(run.location||true):null)
  if(fresh)toast(matchMedia('(pointer:coarse)').matches?'左手推摇杆，右手滑动转向，靠近天王再互动':'走到爱心下方，靠近天王按 E 互动',2900)
}
function interact(){
  if(run?.stage!=='walk'||panel.open)return
  if(!stage.canTalk()){
    stage.straighten()
    toast(stage.moving()?'她在前面等你，跟上去吧！':'再靠近一点，她可不想隔空喊话。',1600)
    return
  }
  run.stage='ask';refresh()
}
function choice(n){
  if(!run||panel.open||!choose(run,n))return
  refresh()
  unlockTime=performance.now()+410
}
function forward(){
  if(!run||panel.open||performance.now()<unlockTime||!confirm(run))return
  refresh()
}
function recall(){
  if(!run||panel.open||!undo(run))return
  refresh()
  toast('「你撤回了，本王又没失忆。」',2000)
}
function stats(){
  const s=score(run.answers)
  for(const [id,n] of [['aff',s.affection],['chaos',s.chaos]]){
    txt(id+'Text',n);$(id).style.width=n+'%'
  }
  show('back',!!run.answers.length&&!run.used)
  return s
}
function refresh(restore){
  toast('')
  if(document.activeElement instanceof HTMLElement)document.activeElement.blur()
  const {answers,stage:mode}=run
  const ch=answers.length-Number(mode==='reply'||mode==='end')
  const scene=scenes[ch],s=stats()
  stage.change(run,restore)
  show('menu',false);show('stats',mode!=='end');show('walk',mode==='walk')
  show('dialog',mode==='ask'||mode==='reply');show('ending',mode==='end');show('pause',mode!=='end')
  if(mode==='walk'){
    txt('task',scene.place+' · 找到天王')
    txt('rounds',(ch+1)+' / 5')
    $('interact').classList.remove('near')
    changeMarker(true)
  }else if(mode==='end'){
    const idx=endingIndex(s.affection,s.chaos)
    const ending=endings[idx]
    txt('endType',ending.kind+'结局'+(found.has(idx)?'':' · 新解锁'))
    txt('endName',ending.name);txt('story',ending.body)
    txt('endStats','好感度 '+s.affection+'　·　精神污染 '+s.chaos)
    found.add(idx);draft=null;persist()
  }else{
    const asking=mode==='ask'
    txt('who','哥布林天王5.0')
    txt('chapter','第 '+(ch+1)+' 幕　·　'+scene.title)
    const selected=scene.opts[answers[ch]]
    const before=score(answers.slice(0,-1))
    txt('line',asking?scene.ask:selected[3])
    const delta=n=>n>0?'+'+n:String(n)
    $('changes').innerHTML=asking?'':'<b>'+icon('heart')+'好感度 '+delta(s.affection-before.affection)+'</b><b>'+icon('ghost')+'精神污染 '+delta(s.chaos-before.chaos)+'</b>'
    $('choices').replaceChildren(...(asking?
      scene.opts.map(([answer],i)=>button('<b>'+(i+1)+'</b>'+answer,()=>choice(i))):
      [button((ch===4?'查看结局':'去'+scenes[ch+1].place)+icon('next'),forward,'main')]))
  }
  checkpoint()
}
let isOff=false
function changeMarker(off){
  isOff=off
  $('pin').classList.toggle('off',off)
  $('pin').firstElementChild.innerHTML=icon(off?'next':'heart')
}
function marker(on,x,y,d,moving,angle){
  const el=$('pin')
  if(on===isOff)changeMarker(!on)
  el.style.left=x+'px';el.style.top=y+'px'
  el.style.setProperty('--arrow',on||angle>=0?'0deg':'180deg')
  const near=!moving&&d<2.12
  el.lastElementChild.textContent=near?'天王':d.toFixed(1)+' m'
  $('interact').classList.toggle('near',near)
}
function wireUp(){
  toggle('start',()=>{
    if(!draft)start(true)
    else modal('重新开始？',['<p>这会替换当前进度。已经解锁的结局会保留。</p>',group('actions',button('先等等',dismiss),button('重新开始',()=>start(true),'main'))])
  })
  toggle('resume',()=>{if(draft)start(false)})
  toggle('profiles',profiles);toggle('gallery',gallery);toggle('settings',settings)
  toggle('sound',toggleSound);toggle('pause',pause);toggle('close',dismiss)
  toggle('help',instructions);toggle('back',recall);toggle('interact',interact)
  toggle('pin',stage.straighten);toggle('quest',stage.straighten)
  toggle('again',()=>start(true));toggle('home',mainMenu)
  show('full',!!document.fullscreenEnabled)
  toggle('full',async()=>{
    try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
    catch{toast('当前窗口不支持全屏')}
  })
  addEventListener('keydown',e=>{
    if(e.repeat||panel.open||!run||e.ctrlKey||e.altKey||e.metaKey)return
    const k=e.key.toLowerCase()
    if(k==='escape'&&run.stage!=='end'){e.preventDefault();pause()}
    else if(k==='e'&&run.stage==='walk')interact()
    else if(k==='r')recall()
    else if(k>='1'&&k<='3'&&k.length===1&&run.stage==='ask')choice(+k-1)
    else if((k==='enter'||k===' '||k==='e')&&run.stage==='reply'&&document.activeElement.tagName!=='BUTTON'){
      e.preventDefault();forward()
    }
  })
  addEventListener('pagehide',checkpoint)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)checkpoint();updateMusic()})
  setInterval(()=>{if(run?.stage==='walk'&&!panel.open)checkpoint()},2500)
}
addIcons()
skinsReady.then(()=>{
  stage=createStage({root:$('game'),marker,stick:$('joystick'),stickPad:$('joystick').firstElementChild,quality})
  wireUp();mainMenu();updateMusic()
  requestAnimationFrame(()=>show('loading',false))
}).catch(error=>{
  console.error(error)
  $('loading').innerHTML='<b>庭院没能打开</b><p>请在支持 WebGL 的浏览器中启用硬件加速。</p>'
  $('loading').append(button('重新载入',()=>location.reload()))
})
