/** The first edition's option order and point values, with a specific response to every answer.
 * Each row is [answer, affection, chaos, reply, his gesture, her reaction]. */
export const scenes=[
  {
    title:'城门口的惯犯', place:'樱花大道', ask:'站住！这个月你已经路过本王的城堡三十二次了。今天又想干什么？',
    opts:[
      ['我只是路过，顺便路过你的心。',5,8,'那你走慢点。上次路过得太快，本王还没来得及……收过路费。','pose','shy'],
      ['听说这里有 Wi-Fi，我来蹭网。',0,18,'密码是「离我远点」，全小写。……哎！站近点，外面信号差。','smug','glasses'],
      ['想看一下王冠，淘宝同款吗？',-4,25,'对，买一送一。下单三年了，今天才把你这个赠品送到。','shock','grin']
    ]
  },
  {
    title:'耳朵的秘密',place:'花径转角',ask:'盯着本王的耳朵看了一路。你那颗心，隔着三棵树都听得见。',
    opts:[
      ['我可以把心跳调成蓝牙模式。',7,5,'不许配对其他设备。……上面写着「连接成功」，你别乱按。','smug','love'],
      ['像两片尊贵的薯片。',-2,16,'你凑这么近，是想听海，还是想听本王嚼碎你的年终奖？','laugh','cold'],
      ['我能摸一下吗？就一下！',2,22,'不行。……手伸出来，掌心朝上。是我的耳朵想碰你。','shy','shy']
    ]
  },
  {
    title:'暖气的阴谋',place:'东侧花廊',ask:'本王从不脸红。刚才只是城堡的暖气开太大了。对，露天的也开了。',
    opts:[
      ['把空调调成「心动制冷」。',8,7,'遥控器给我。你刚才按的是「送风」，怎么把手也送过来了？','wave','shy'],
      ['你脸红得像熟透的番茄。',-5,20,'厨房！今晚加一道番茄炒蛋。番茄在这儿，笨蛋也在这儿。','shock','grin'],
      ['遵命，陛下。臣先跪为敬。',3,12,'平身！……你先别起来。管家！把订婚用的地毯撤了，谁让你铺的！','bow','shock']
    ]
  },
  {
    title:'落水考验',place:'许愿喷泉',ask:'认真回答。我跟王冠一起掉水里，你先捞谁？',
    opts:[
      ['先救你，因为王冠会游泳。',9,4,'它不会。……但本王会。练了三年，就等你跳下来，换我把你捞走。','pose','love'],
      ['先救王冠，毕竟它比较贵。',-8,10,'恭喜，你和它很般配。婚礼就在水底办，我负责往里扔硬币。','collar','cold'],
      ['我先拍照发朋友圈。',-3,30,'记得选双人合照。三、二、一……你也给本王下来吧！','shock','laugh']
    ]
  },
  {
    title:'最后的告白',place:'城堡台阶',ask:'最后一个问题。把王冠摘下来，城堡也搬走……你喜欢的是本王，还是本王的王位？',
    opts:[
      ['喜欢你。王位可以留给我们的猫。',12,3,'我们的……猫？本王没同意啊。……橘的吧，显得富贵。','shy','love'],
      ['王位。你可以坐我旁边。',-10,12,'行。王位刚送去翻修。你先在旁边扎个马步，本王坐哪儿你知道吧？','collar','glasses'],
      ['我喜欢你头上的 Wi-Fi 信号。',-2,28,'很好。即日起更改密码。大写的「滚」，后面加五百二十个感叹号。','laugh','grin']
    ]
  }
]
export const endings=[
  {name:'王冠共享协议',kind:'真爱',hint:'好感至少 32，精神污染低于 65',mood:['shy','love'],
   body:'天王踮起脚，把王冠往他头上一扣。「从今天起，你就是本王唯一认可的麻烦。」刀疤男难得没接话。他正忙着把两个人牵着的手，偷偷换成十指相扣。'},
  {name:'本王才没有喜欢你',kind:'傲娇',hint:'好感 12～31，精神污染低于 65',mood:['smug','shy'],
   body:'「只是暂时允许你留下。」她说。刀疤男低头看见，王座旁的小凳子上刻着自己的名字。下面还有一行小字，「暂时，期限九十九年」。'},
  {name:'请勿靠近王室',kind:'普通',hint:'好感低于 12，精神污染低于 65',mood:['collar','cold'],
   body:'刀疤男被封为「王国一级噪音源」，礼送出城。他对着禁入告示整理领口，发现背面有一行熟悉的字迹。「下次走侧门。别嚷嚷。」'},
  {name:'精神污染统治世界',kind:'隐藏',hint:'把精神污染推到 65 或以上',mood:['laugh','grin'],
   body:'这场告白最终发展成了双人脱口秀。天王负责捧哏，刀疤男负责冷场。第二天王国取消供暖，全靠臣民跺脚取暖。两人巡演的第一站叫「蜜月」。'}
]
const cap=n=>Math.min(100,Math.max(0,n))
export function endingIndex(a,c){return a>=32&&c<65?0:c>=65?3:a<12?2:1}
export function newRun(){return {answers:[],used:false,stage:'walk'}}
export function valid(run){
  return !!run && Array.isArray(run.answers) && run.answers.length<=5 &&
    run.answers.every(i=>Number.isInteger(i)&&i>=0&&i<3)&&typeof run.used==='boolean'&&
    (run.stage==='reply'?run.answers.length>0:['walk','ask'].includes(run.stage)&&run.answers.length<5)
}
export function score(answers){
  let affection=0,chaos=0
  answers.forEach((index,ch)=>{
    const [,a,c]=scenes[ch].opts[index]
    affection=cap(affection+a)
    chaos=cap(chaos+c)
  })
  return {affection,chaos,ending:endings[endingIndex(affection,chaos)].name}
}
// Stage gates are synchronous. Separate reply and confirmation even on the final round.
export function choose(run,option){
  if(run.stage!=='ask'||run.answers.length>=scenes.length||![0,1,2].includes(option))return false
  run.stage='reply'
  run.answers.push(option)
  return true
}
export function undo(run){
  if(!run.answers.length||run.used||run.stage==='end')return false
  run.answers.pop()
  run.used=true
  run.stage='ask'
  return true
}
export function confirm(run){
  if(run.stage!=='reply')return false
  run.stage=run.answers.length===scenes.length?'end':'walk'
  return true
}
