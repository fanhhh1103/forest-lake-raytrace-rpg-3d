// The controls. Nothing of the world is drawn here: fish, tackle, coins and signs are solid things in the
// scene. The pictures of the fish are photographs of the same meshes.
import {docks} from '../scene/lakeside.js'
import {fish,upgrades} from './fishing.js'
import {MOODS} from './moods.js'
import {VIEWS} from './views.js'
const ink='#102e31',paper='#fff2d1',gold='#ffcf73',teal='#125653',glass='#0f2b2cd9',edge='#ffe7b55c'
const TAU=2*Math.PI
let c,s,W,H,port,pictures
function box(x,y,w,h,r,fill,stroke,width=2){
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
}
function disk(x,y,r,fill){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=fill;c.fill()}
function label(str,x,y,size,col=paper,weight=650,align='center'){
  c.font=weight+' '+size+'px "PingFang SC",system-ui,sans-serif';c.textBaseline='middle';c.textAlign=align;c.fillStyle=col;c.fillText(str,x,y)
}
function pill(id,x,y,w,h,text,fill=glass,col=paper,size=25){
  s.buttons.push({id,x,y,w,h})
  box(x,y,w,h,h/2,fill,edge,1.6);label(text,x+w/2,y+h/2+1,size,col)
}
function coin(x,y,r){
  disk(x,y+2,r,'#ac5c22');disk(x,y,r,'#ffb733');disk(x,y,.78*r,'#ffe38a')
  label('¥',x,y+.08*r,r*1.23,'#a34d18',900)
}
// A photograph of the solid fish, fitted into a width.
function picture(id,x,y,w){
  const image=pictures?.[id]
  if(!image?.width)return
  const h=w*image.height/image.width
  c.drawImage(image,x-w/2,y-h/2,w,h)
}
const fishNames=['鲫鱼','三文鱼','锦鲤','金枪鱼']
function hud(){
  const top=30,left=32,right=W-32
  box(left,top,port?420:438,88,26,glass,edge)
  coin(left+46,top+44,25)
  label(s.save.money.toLocaleString('en-US'),left+84,top+45,33,gold,800,'left')
  picture(3,left+262,top+44,86)
  label('鱼篓 '+s.save.basket.length,left+314,top+45,24,paper,650,'left')
  s.buttons.push({id:'book',x:left,y:top,w:438,h:88})
  box(left,top+100,324,54,27,'#fff3d9ec')
  picture(s.bounty,left+48,top+127,70)
  label('今日双倍 · '+fishNames[s.bounty],left+94,top+128,22,ink,700,'left')
  // Views and light, top right.
  const wide=port?212:176
  const x0=right-(port?2:4)*(wide+10)+10
  VIEWS.forEach((name,i)=>{
    const [u,v]=port?[x0+(i%2)*(wide+10),top+Math.floor(i/2)*62]:[x0+i*(wide+10),top]
    const on=s.views.mode===i
    pill('view'+i,u,v,wide,54,name,on?paper:glass,on?ink:paper,23)
  })
  const y1=top+(port?132:66)
  MOODS.forEach((name,i)=>{
    const on=i===s.time
    pill('time'+i,right-(3-i)*106+6-(port?0:0),y1,100,50,name,on?gold:glass,on?ink:paper,22)
  })
  pill('sound',right-3*106-104,y1,120,50,s.audio.enabled?'声音 开':'声音 关',s.audio.enabled?glass:'#a53d30f0',paper,20)
  pill('demo',right-262,H-106,262,72,'▶ 自动体验演示','#a53d30f0',paper,26)
  pill('book',left,H-106,172,72,'鱼种图鉴',glass,paper,25)
  const help='V 换视角 · Q/E 或右键拖动环绕 · 滚轮缩放 · WASD 或点击走动 · M 静音'
  if(!port&&s.phase==='walk'&&!s.tab)label(help,W/2,H-26,19,'#fffdf3cc',600)
  if(s.phase==='walk'&&!s.tab){
    const y=H-(port?218:134)
    if(s.near>=0){
      pill('fish',W/2-206,y,412,80,'空格 / 点这里 甩杆',gold,ink,29)
      if(s.save.basket.length)pill('sell',W/2-126,y-78,252,64,'F 回店卖鱼',teal,paper,25)
    }else if(s.atShop){
      pill('sell',W/2-214,y,222,76,s.save.basket.length?'F 卖鱼':'F 升级店铺',gold,ink,27)
      pill('fish',W/2+20,y,192,76,'去钓鱼',teal,paper,27)
    }else if(s.save.basket.length)pill('sell',W/2-146,y,292,76,'F 回日料店卖鱼',gold,ink,27)
    else pill('fish',W/2-126,y,252,76,'去钓鱼',gold,ink,27)
  }
}
// The two names over the shop door, as they stand in the image right now.
const NAMES=[[2.08,3.05,4.13,3.34],[1.3,1.9,2.75,2.95]]
function nameplates(){
  return NAMES.map(([half,low,high,z])=>{
    const at=[-half,half].flatMap(u=>[low,high].map(v=>s.project(u,v,z)))
    return at.every(p=>p[2])&&[Math.min(...at.map(p=>p[0])),Math.min(...at.map(p=>p[1])),Math.max(...at.map(p=>p[0])),Math.max(...at.map(p=>p[1]))]
  }).filter(Boolean)
}
// The highest free row for a message: under the upper controls if they are shown, else at the very top. It
// only leaves that row when the camera brings a name of the shop there. While a name fills the whole picture
// there is none, and the message waits those few frames.
function clearRow(left,w,h){
  const top=port?330:s.demo||s.clean?30:96,names=nameplates(),keys=s.buttons.filter(b=>!b.id.startsWith('dock'))
  const free=y=>y>=24&&y+h<H-150&&names.every(([a,b,c,d])=>left>c+16||left+w<a-16||y>d+16||y+h<b-16)&&keys.every(k=>left>k.x+k.w+8||left+w<k.x-8||y>k.y+k.h+8||y+h<k.y-8)
  return [top,...names.flatMap(([,b,,d])=>[b-h-20,d+20]).sort((a,b)=>a-b)].find(free)
}
function feedback(){
  // While she fishes, the bar keeps to the bottom edge: the fish fights right above it.
  const x=W/2,y=H-(port?250:['reel','bite','wait'].includes(s.phase)?88:126)
  if(['reel','bite','wait'].includes(s.phase)){
    const w=508
    box(x-w/2,y-61,w,125,32,'#0f2b2ce6','#ffecbda0')
    label(s.phase==='wait'?'等一等，浮漂一沉就收线':s.phase==='bite'?'上钩了！按住空格或屏幕收线':'按住或轻点，让指针留在绿色区',x,y-24,25,s.phase==='bite'?gold:paper)
    box(x-209,y+5,418,20,10,'#99704c')
    box(x-75,y+5,209,20,9,'#6cda96')
    const u=x-209+418*s.tension
    box(u-6,y-3,12,36,6,paper)
    if(s.progress>0)box(x-207,y+42,414*Math.min(1,s.progress),6,3,gold)
    s.buttons.push({id:'fish',x:x-w/2,y:y-62,w,h:126})
  }
  if(s.phase==='catch'&&s.age>s.leapTime*.7){
    const f=fish[s.current],w=s.current===4?640:540
    box(x-w/2,y-46,w,96,36,'#0f2b2cf0',gold,3)
    label(f.name,x-w/2+39,y+2,33,paper,750,'left')
    label('¥'+f.price,x+w/2-37,y+2,37,gold,850,'right')
  }
  if(s.phase==='sell'&&s.receipt){
    box(x-252,y-60,504,124,34,'#0f2b2cf0',gold,3)
    coin(x-154,y-12,26);label('入账  +¥'+s.receipt.total,x+24,y-12,41,gold,800)
    label([s.receipt.extra?'今日双倍 +¥'+s.receipt.extra:'',s.receipt.tip?'大鱼小费 +¥'+s.receipt.tip:''].filter(Boolean).join('     ')||'今日鲜鱼已售出',x,y+34,23,paper)
  }
  if(s.message&&s.clock<s.messageEnd){
    // Beside the view buttons it moves over to the left, clear of them.
    const w=s.message.length*27+78,wall=Math.min(...s.buttons.filter(b=>b.id.startsWith('view')).map(b=>b.x)),m=port?x:Math.min(x,wall-16-w/2),y=clearRow(m-w/2,w,60)
    if(y!==undefined){box(m-w/2,y,w,60,26,'#0f2b2cf0',gold,2);label(s.message,m,y+31,26,gold)}
  }
}
function panel(){
  const x=W/2,y=H/2,w=794,h=s.tab==='book'?703:535
  c.fillStyle='#061c2088';c.fillRect(0,0,W,H);s.buttons=[]
  box(x-w/2,y-h/2,w,h,42,paper,ink,5)
  label(s.tab==='book'?'森林湖 · 鱼种图鉴':'肥鱼日料店',x,y-h/2+65,40,ink,850)
  pill('close',x+w/2-93,y-h/2+31,57,57,'×',ink,paper,36)
  if(s.tab==='book'){
    fish.forEach((f,i)=>{
      const b=y-h/2+160+i*99
      box(x-355,b-43,710,85,19,'#e8d9b9')
      picture(i,x-292,b,i===4?96:112)
      label(f.name,x-226,b-10,27,ink,750,'left')
      label((s.save.found.includes(i)?'已钓获':'未发现')+'   ·   篓中 '+s.save.basket.filter(v=>v===i).length+' 条',x-226,b+21,19,'#71603d',500,'left')
      label('¥'+f.price,x+314,b,31,teal,800,'right')
    })
    label('已收集 '+s.save.found.length+' / 5      ·      累计售出 '+s.save.sold+' 条',x,y+h/2-45,24,ink)
  }else{
    label('可用余额  ¥'+s.save.money,x,y-136,31,teal,750)
    upgrades.forEach(([title,cost,detail],i)=>{
      const b=y-26+i*140,owned=s.save[i?'neon':'rod']
      box(x-357,b-59,714,120,21,'#e9dabc')
      label(title,x-324,b-21,32,ink,760,'left')
      label(detail,x-324,b+23,22,'#685d42',500,'left')
      pill('buy'+i,x+130,b-32,196,67,owned?'已升级':'升级 ¥'+cost,owned?'#6c8174':teal,paper,24)
    })
    label('点空白处继续垂钓',x,y+220,22,ink)
  }
}
export function paint(ctx,state,icons,width,height){
  c=ctx;s=state;W=width;H=height;port=W<H;pictures=icons
  c.lineJoin='round';c.lineCap='round';s.buttons=[]
  if(!s.demo&&!s.clean&&s.phase==='walk')docks.forEach(([u,v],i)=>{
    const [x,y,shown]=s.project(u,.18,v)
    if(shown)s.buttons.push({id:'dock'+i,x:x-54,y:y-54,w:108,h:108})
  })
  if(!s.demo&&!s.clean)hud()
  if(s.demo&&!s.clean&&!s.film){pill('demo',W-214,32,182,57,'退出演示',glass,paper,23);pill('sound',W-368,32,140,57,s.audio.enabled?'声音 开':'声音 关',s.audio.enabled?glass:'#a53d30f0',paper,22)}
  if(s.tab)panel()
  if(!s.clean)feedback()
}
