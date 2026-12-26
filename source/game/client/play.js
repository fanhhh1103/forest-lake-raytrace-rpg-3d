import {site,spots,docks,counter,loop} from '../scene/lakeside.js'
import {route,step,distance,floor} from './walk.js'
import {face} from './crew.js'
import {newSave,drawFish,trade,upgrade,upgrades,fish} from './fishing.js'
import {lakesideSound} from './audio.js'
import {paint} from './screen.js'
import {LAKE,REACH} from './stage.js'
import {Moods} from './moods.js'
import {Views} from './views.js'
import {toScreen} from '../../engine/lens.js'

const SAVE='feiyu-lake-2'
const TURN=Math.PI*1.25
const keys={a:[-1,0],d:[1,0],w:[0,1],s:[0,-1],arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,1],arrowdown:[0,-1]}
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(v,hi))
const approach=(a,b,k)=>a+(b-a)*k
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
const phase=(s,name)=>{s.phase=name;s.age=0}
const nearby=p=>docks.findIndex(d=>distance(d,p)<1.39)
const start=[.12,4.78]
const queue=[[-1.8,4.18],[-4.55,4.71],[3.69,4.43],[6.45,4.4]]
const landings=[null,null,null,[11.45,14.2],[6.2,4.45]]
// Nobody ever walks backwards: people turn first, and set off as they come round.
function turnTo(from,to,dt){
  const gap=wrap(to-from)
  return {heading:from+gap*(1-Math.exp(-dt*17)),pace:clamp(Math.cos(gap)*1.6,0,1)}
}
export function play(lake){
  const {canvas,engine,actors,stage}=lake
  const audio=lakesideSound(),views=lake.views=new Views(engine.lens),moods=lake.moods=new Moods()
  const s=lake.game={
    save:JSON.parse(localStorage.getItem(SAVE)||'null')||newSave(),bounty:1+Math.floor(Date.now()/86400000)%3,
    pos:[...start],route:[],time:0,clock:0,age:0,phase:'walk',travel:0,heading:face(0,1),castTime:.72,leapTime:.8,
    demo:false,held:false,tab:'',fx:[],buttons:[],audio,clean:false,progress:0,tension:0,events:[]
  }
  const ctx=canvas.getContext('2d')
  const held=new Set()
  let last=performance.now(),backup,arrival='',clickUntil=0,nextTick=0,foot=0,marked=null
  const log=(type,data)=>{s.events.push([Number(s.clock.toFixed(3)),type,data]);if(s.events.length>100)s.events.shift()}
  function persist(){if(!s.demo)localStorage.setItem(SAVE,JSON.stringify(s.save))}
  function hint(text,seconds=2){s.message=text;s.messageEnd=s.clock+seconds}
  function resetDemo(){
    const {view,...rest}=backup
    Object.assign(s,rest,{demo:false,tour:false,tab:'',route:[],fx:[],held:false,message:'',receipt:null})
    views.set(view);arrival='';foot=s.travel;phase(s,'walk');held.clear()
  }
  function demo(){
    if(s.demo){resetDemo();return}
    backup={save:s.save,bounty:s.bounty,time:s.time,pos:s.pos,view:views.mode};foot=0
    held.clear();s.tab='';s.demo=true;s.demoStart=s.clock;s.demoStage=0;s.message='';s.held=false;clickUntil=0
    s.save=newSave();s.bounty=3;s.time=0;s.pos=[...start];s.fx=[];s.receipt=null
    views.set(0);phase(s,'walk');go(docks[0].slice(0,2),'cast')
    log('demo',true)
  }
  function go(dest,event=''){
    arrival=event;s.route=route(s.pos,dest)
    if(s.route.length)marked={position:s.route.at(-1),since:s.clock}
    if(!s.route.length&&arrival)arrive()
  }
  function arrive(){
    const action=arrival;arrival=''
    if(action==='cast')cast()
    if(action==='sell')sell()
    if(action==='shop')s.tab='shop'
  }
  // Rings on the water and drops in the air, both simulated by the engine.
  function splash(place,strength=1){
    const [x,,z]=site(place.x,LAKE,place.z)
    const {wake,drops}=engine.renderer
    wake.mark([x,z],.13+.09*strength,{splash:-1.1*strength})
    for(let i=0;i<Math.round(26*strength);i++){
      const a=i*2.39996,out=(.35+Math.random()*.9)*strength,up=(1.4+Math.random()*2.6)*Math.sqrt(strength)
      drops.throw([x+Math.cos(a)*.1,site(0,LAKE,0)[1]+.02,z+Math.sin(a)*.1],[Math.cos(a)*out,up,Math.sin(a)*out],site(0,LAKE,0)[1],lake.time,.009+Math.random()*.013)
    }
  }
  function burst(kind,x,y,z,count){
    for(let i=0;i<count;i++){
      const sp=.4+Math.random()
      s.fx.push({kind,x,y,z,at:s.clock+i*.02,dx:sp*Math.sin(i*2.4)*(kind==='coin'?1.72:1),dy:sp*(2+Math.random()*2.7),i})
    }
  }
  const water=()=>({x:s.target[0],z:s.target[1]})
  function cast(){
    const i=nearby(s.pos)
    if(i<0||s.phase!=='walk')return
    s.route=[];s.dock=i;s.target=docks[i].slice(2);s.progress=0;s.tension=.26;s.held=held.has(' ')
    s.current=s.next??(s.demo?3:drawFish(s.save.rod));s.next=undefined
    s.biteAfter=s.demo?.9:.8+Math.random()*1.3
    phase(s,'cast');audio.play('cast');log('cast',i)
  }
  function reel(){
    if(s.phase==='bite'){phase(s,'reel');splash(water(),.8);log('reel',s.dock)}
    s.held=true;clickUntil=s.clock+.24
  }
  function win(){
    s.held=false;s.save.basket.push(s.current)
    if(!s.save.found.includes(s.current))s.save.found.push(s.current)
    persist();audio.play('leap');phase(s,'catch')
    // Right where the arc of the catch begins, see stage.js: the float is reeled in towards 1.7 m before her.
    const [u,v]=s.pos,far=distance(s.target,s.pos),share=.4+.6*1.7/far
    splash({x:u+(s.target[0]-u)*share,z:v+(s.target[1]-v)*share},1.9)
    burst('star',s.pos[0],2.4,s.pos[1],12)
    log('caught',fish[s.current].name)
  }
  const inShop=()=>distance(counter,s.pos)<=1.48
  function sell(){
    if(!inShop()||s.phase!=='walk')return
    s.route=[]
    if(!s.save.basket.length){s.tab='shop';return}
    s.receipt=trade(s.save,s.bounty);persist()
    phase(s,'sell');audio.play('sell')
    burst('coin',s.pos[0],2.1,s.pos[1]+.3,16)
    if(s.receipt.extra)burst('heart',spots[0][0],2.1,spots[0][1]+.3,7)
    if(s.receipt.tip){burst('star',5.2,2.4,4.3,12);audio.play('tip')}
    log('sale',s.receipt.total)
  }
  function buy(i){
    if(!inShop())return
    if(upgrade(s.save,i)){
      persist();audio.play('up');hint(i?'十二盏灯笼全亮了！看湖面':'碳素鱼竿到手')
      log('upgrade',i)
    }else if(!s.save[i?'neon':'rod'])hint('还差 ¥'+(upgrades[i][1]-s.save.money))
  }
  function act(id){
    if(id==='demo'){demo();return}
    if(id==='sound'){audio.toggle();return}
    if(id==='view'){views.next();s.viewAt=s.clock;return}
    if(id.startsWith('view')){views.set(+id.slice(-1));s.viewAt=s.clock;return}
    if(s.demo)return
    if(id==='close'){s.tab='';return}
    if(id==='book'){s.tab=s.tab==='book'?'':'book';return}
    if(id.startsWith('time')){s.time=+id.slice(-1);return}
    if(id.startsWith('buy')){buy(+id.slice(-1));return}
    if(s.tab)return
    if(id==='fish'&&(s.phase==='bite'||s.phase==='reel')){reel();return}
    if(s.phase!=='walk')return
    if(id==='fish'){
      if(nearby(s.pos)>=0)cast()
      else go(docks[0].slice(0,2),'cast')
    }else if(id==='sell'){
      if(inShop())sell()
      else go(counter,'sell')
    }else if(id.startsWith('dock'))go(docks[+id.slice(-1)].slice(0,2),'cast')
  }
  s.act=act;s.views=views
  // --- Mouse and keys: left clicks play, the right button and Q/E turn the view, the wheel zooms.
  const pointer=e=>{const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)/b.width*canvas.width/s.unit,(e.clientY-b.top)/b.height*canvas.height/s.unit]}
  const button=(x,y)=>s.buttons.findLast(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)
  const fingers=new Map()
  let drag=null,pinch=0
  canvas.oncontextmenu=e=>e.preventDefault()
  canvas.onpointermove=e=>{
    if(fingers.has(e.pointerId))fingers.set(e.pointerId,[e.clientX,e.clientY])
    if(fingers.size===2){
      const [a,b]=[...fingers.values()],wide=distance(a,b)
      if(pinch)views.zoom=clamp(views.zoom*pinch/wide,.35,2.6)
      pinch=wide
    }
    if(drag&&drag.id===e.pointerId&&fingers.size<2){
      views.grabbed=true
      views.orbit((e.clientX-drag.x)*.0062,(e.clientY-drag.y)*.0042)
      drag.moved+=Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y)
      Object.assign(drag,{x:e.clientX,y:e.clientY})
    }else canvas.style.cursor=button(...pointer(e))?'pointer':'default'
  }
  canvas.onpointerdown=e=>{
    audio.unlock();canvas.setPointerCapture(e.pointerId)
    fingers.set(e.pointerId,[e.clientX,e.clientY]);pinch=0
    const [x,y]=pointer(e),b=button(x,y)
    if(e.button===2||e.button===1||(!b&&e.pointerType==='touch'&&s.phase==='walk'&&!s.tab)){drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:0,touch:e.button===0};if(e.button)return}
    if(b){act(b.id);return}
    if(s.demo||drag)return
    if(s.tab){s.tab='';return}
    if(['bite','reel'].includes(s.phase)){reel();return}
    walkTo(e)
  }
  function walkTo(e){
    if(s.phase!=='walk')return
    const b=canvas.getBoundingClientRect()
    const v=stage.local(engine.pick(e.clientX-b.left,e.clientY-b.top))
    if(Math.abs(v.x)<3.5&&v.z<3.85&&v.z>-3)go(counter,'sell')
    else go([v.x,v.z])
  }
  const release=e=>{
    fingers.delete(e.pointerId);s.held=false;pinch=0
    if(drag?.id===e.pointerId){
      if(drag.touch&&drag.moved<9&&!s.demo&&!s.tab)walkTo(e)
      drag=null;views.grabbed=false
    }
  }
  canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=release
  canvas.onwheel=e=>{e.preventDefault();views.zoom=clamp(views.zoom*Math.exp(e.deltaY*.0011),.35,2.6)}
  window.onkeydown=e=>{
    const k=e.key.toLowerCase()
    if(e.repeat||e.metaKey||e.ctrlKey)return
    audio.unlock()
    if(k in keys||k===' ')e.preventDefault()
    if(k===' '&&!s.demo)held.add(' ')
    if(k==='q'||k==='e'){held.add(k);return}
    if(k==='v'){act('view');return}
    if(k==='r'){views.set(views.mode);return}
    if(k==='escape'){if(s.demo)resetDemo();else{s.tab='';s.route=[];arrival='';if(s.phase!=='sell'&&s.phase!=='catch')phase(s,'walk')}return}
    if(k==='h'){s.clean=!s.clean;return}
    if(k==='m'){act('sound');return}
    if(k==='p'){act('demo');return}
    if(s.demo)return
    if(k in keys){held.add(k);s.route=[];arrival='';s.tab=''}
    else if(k===' '){act('fish');s.held=true}
    else if(k==='f'||k==='enter')act('sell')
    else if(k==='b')act('book')
    else if(['1','2','3'].includes(k))act('time'+(+k-1))
  }
  window.onkeyup=e=>{held.delete(e.key.toLowerCase());if(e.key===' ')s.held=false}
  window.onblur=()=>{held.clear();s.held=false}
  s.keys=held
  // --- Everyone moves
  function walk(dt){
    const [x,z]=s.pos
    const speed=s.tour?6.6:s.demo?3.9:4.35
    const pressed=[...held].filter(k=>k in keys)
    if(pressed.length){
      const [u,v]=pressed.reduce(([a,b],k)=>[a+keys[k][0],b+keys[k][1]],[0,0])
      // Up means away from the camera, whichever way it looks.
      const yaw=engine.lens.yaw-TURN
      const dx=Math.cos(yaw)*u-Math.sin(yaw)*v,dz=-Math.sin(yaw)*u-Math.cos(yaw)*v
      if(u||v){
        const turned=turnTo(s.heading,face(dx,dz),dt);s.heading=turned.heading
        const k=dt*speed*turned.pace/Math.hypot(dx,dz)
        s.pos=step(s.pos,dx*k,dz*k)
        // Along a railing she looks where she really goes.
        const [mx,mz]=[s.pos[0]-x,s.pos[1]-z]
        if(Math.hypot(mx,mz)>.0001&&Math.abs(wrap(face(mx,mz)-s.heading))>1.4)s.pos=[x,z]
      }
    }else if(s.route.length){
      const to=s.route[0],len=distance(s.pos,to)
      if(len>.001){
        const turned=turnTo(s.heading,face(to[0]-x,to[1]-z),dt);s.heading=turned.heading
        const f=Math.min(1,speed*turned.pace*dt/len)
        s.pos=[approach(x,to[0],f),approach(z,to[1],f)]
      }
      if(distance(s.pos,to)<=.004){
        s.pos=s.route.shift()
        if(!s.route.length)arrive()
      }
    }
    const delta=Math.hypot(s.pos[0]-x,s.pos[1]-z)
    if(delta>.0001){
      s.walking=true;s.travel+=delta
      if(s.travel>=foot){audio.play('foot');foot=s.travel+.56}
    }
  }
  function direct(){
    // The demo cuts between the four views like a short film.
    const t=s.clock-s.demoStart
    const at=(n,time,fn)=>{if(s.demoStage===n&&t>time){s.demoStage++;fn()}}
    at(0,1.2,()=>views.set(1))
    if(s.demoStage===1&&s.phase==='walk'&&s.save.basket.length){s.demoStage=2;views.set(2)}
    if(s.demoStage===2&&s.phase==='sell'){s.demoStage=3;s.time=1;views.set(0)}
    if(s.demoStage===3&&s.phase==='sell'&&s.age>1.5){s.demoStage=4;buy(1);s.demoMark=t}
    if(s.demoStage===4&&t>s.demoMark+1.6){s.demoStage=5;s.time=2}
    if(s.demoStage===5&&t>s.demoMark+4){
      s.demoStage=6;s.tour=true;phase(s,'walk');views.set(2)
      s.route=[[0,4.99],...loop.slice(1,5).map(([x,z])=>[x,z])]
    }
    if(s.demoStage===6&&t>s.demoMark+8.4){s.demoStage=7;views.set(3)}
    if(s.demoStage===7&&t>s.demoMark+12)resetDemo()
  }
  s.advance=dt=>{
    const before=s.age
    s.clock+=dt;s.age+=dt;s.walking=false
    s.fx=s.fx.filter(v=>s.clock-v.at<1.44)
    if(s.demo)direct()
    if(held.has('q')||held.has('e')){views.turn=wrap(views.turn+(held.has('q')?-1:1)*1.5*dt);views.grabbed=true}
    else if(!drag)views.grabbed=false
    if(s.phase==='walk')walk(dt)
    else if(s.phase==='cast'&&s.age>=s.castTime){
      phase(s,'wait');splash(water(),.55);audio.play('drop')
    }else if(s.phase==='wait'&&s.age>=s.biteAfter){
      phase(s,'bite');splash(water(),.45);audio.play('bite');log('bite',s.dock)
    }else if(s.phase==='bite'&&(s.demo&&s.age>.7||s.held||held.has(' ')))reel()
    else if(s.phase==='reel'){
      const pull=s.demo||s.held||s.clock<clickUntil
      s.tension=clamp(s.tension+dt*(pull?(.61-s.tension)*5+.19*Math.sin(s.clock*8):-.52),.04,.96)
      if(s.clock>=nextTick){audio.play('thrash');nextTick=s.clock+.62}
      if(s.tension>.32&&s.tension<.82)s.progress+=dt*(pull?.352:.19)
      if(s.progress>=1)win()
    }else if(s.phase==='catch'&&s.age>2.7){
      phase(s,'walk')
      if(s.demo)go(counter,'sell')
      else hint('鲜鱼已入篓，按 F 回店卖鱼')
    }else if(s.phase==='sell'&&!s.demo&&s.age>2.9){
      phase(s,'walk');s.tab='shop'
    }
    audio.reel(s.phase==='reel'&&(s.demo||s.held||s.clock<clickUntil)?1:0);audio.scene(s.time)
    if(s.phase==='catch'&&before<s.leapTime&&s.age>=s.leapTime)audio.play('catch')
    s.near=nearby(s.pos);s.atShop=inShop()
    const waiting=['cast','wait','bite','reel'].includes(s.phase)
    if(!s.walking&&!s.route.length&&![...held].some(k=>k in keys)){
      const to=waiting||s.phase==='catch'?face(s.target[0]-s.pos[0],s.target[1]-s.pos[1]):face(0,1)
      // With a trophy in her arms she turns toward the eye.
      const show=s.phase==='catch'&&s.age>s.leapTime*.6?engine.lens.yaw+(s.current===4?-.22:-.25):to
      s.heading+=wrap(show-s.heading)*(1-Math.exp(-dt*9))
    }
    const ordering=waiting||s.phase==='catch'||s.phase==='sell'||s.save.basket.length>0
    actors.forEach((a,i)=>{
      let [x,z]=s.pos
      if(i){
        a.place??=[...spots[i-1]]
        if(a.ordering!==ordering){
          a.ordering=ordering
          if(i===1||(!ordering&&distance(a.place,spots[i-1])<.001))a.path=[]
          else if(i===2)a.path=route(a.place,ordering?queue[i-1]:spots[i-1])
          else if(ordering)a.path=distance(a.place,spots[i-1])<.5?[landings[i],...route(landings[i],queue[i-1])]:route(a.place,queue[i-1])
          else a.path=[...route(a.place,landings[i]),spots[i-1]]
        }
        a.moving=false
        if(a.path.length){
          const to=a.path[0],dist=distance(a.place,to)
          if(dist>.001){
            const turned=turnTo(a.heading,face(to[0]-a.place[0],to[1]-a.place[1]),dt);a.heading=turned.heading
            const k=Math.min(1,dt*(i===2?4.65:3.15)*turned.pace/dist)
            a.moving=k*dist>.0005
            a.place=a.place.map((v,j)=>approach(v,to[j],k))
          }
          if(distance(a.place,to)<.004)a.path.shift()
        }
        ;[x,z]=a.place
      }
      const [oldX,,oldZ]=a.position
      const y=floor(x,z)
      const hop=!i&&s.walking?.064*Math.abs(Math.sin(s.travel*6.04)):!i&&s.phase==='catch'&&s.age>s.leapTime?.16*Math.max(0,Math.sin((s.age-s.leapTime)*7)):i&&a.moving?.05*Math.abs(Math.sin((a.stride||0)*6.04)):0
      a.position=site(x,y+hop,z)
      const walking=i===0?s.walking:a.moving
      if(i&&!walking&&!a.path.length)a.heading+=wrap(face([0,.28,.05,-.39,-.37][i],1)-a.heading)*(1-Math.exp(-dt*7))
      if(!i)a.heading=s.heading
      const clip=i?(s.phase==='sell'?'talk':i===3&&!ordering?'work':'idle'):s.phase==='catch'&&s.age>s.leapTime?(s.current===4?'idle':'wave'):waiting||s.phase==='catch'?'work':s.phase==='sell'?'salute':'idle'
      a.motion=[{clip,phase:(i?s.clock+i*.47:s.age)/a.skeleton.clips[clip].seconds,weight:1}]
      if(walking){
        a.stride=(a.stride||0)+Math.hypot(a.position[0]-oldX,a.position[2]-oldZ)
        a.motion.push({clip:'step',phase:a.stride/1.04,weight:14})
      }
      const cheer=i===0&&s.phase==='catch'?clamp((s.age-s.leapTime*.5)*3,0,1):0
      const castLift=s.phase==='cast'?Math.sin(Math.PI*clamp(s.age/s.castTime,0,1)):0
      const strain=s.phase==='reel'?.3+.35*s.tension:s.phase==='catch'?.55*(1-cheer):0
      a.tilt=cheer?-.19:i===3?-.2:-.145
      a.liftL=i===0?(cheer*.9+castLift*1.17+strain+(waiting?.26:0)):i===2?.72:0
      a.liftR=i===0?-.9*cheer:0
      if(!i){
        const want=s.phase==='catch'&&s.current===4&&s.age>s.leapTime*.3?1:0,share=approach(a.reach?.share??0,want,1-Math.exp(-dt*14))
        a.reach={direction:REACH,share:share<.002?0:share}
      }
    })
    engine.mood=moods.update(s.time,s.save.neon,dt)
    engine.feet=actors.map(({position:[x,y,z]})=>[x,y,z,.62])
    const [x,z]=s.pos
    engine.middle=(p=>[p[0],p[2]])(site(s.target?.[0]??x,0,s.target?.[1]??z+3))
    const spot=s.phase==='walk'&&!s.demo&&!s.clean?(s.route.length?s.route.at(-1):s.near<0&&!s.save.basket.length?docks[0].slice(0,2):null):null
    engine.marker=spot&&{position:(p=>[p[0],p[2]])(site(spot[0],0,spot[1])),radius:.4+.03*Math.sin(s.clock*4),strength:.85}
  }
  const shot=()=>({
    place:[s.pos[0],floor(...s.pos),s.pos[1]],heading:s.heading-TURN,target:['cast','wait','bite','reel','catch'].includes(s.phase)?s.target:null,
    phase:s.phase,caught:s.current,leaping:s.phase==='catch'&&s.age<s.leapTime,aspect:innerWidth/innerHeight,
  })
  function resize(){
    const ratio=Math.min(devicePixelRatio,2)
    canvas.width=Math.round(innerWidth*ratio);canvas.height=Math.round(innerHeight*ratio)
    // The controls are drawn for a page 1920 wide, or 1080 on a phone held upright.
    s.unit=Math.max(innerWidth<innerHeight?canvas.width/1080:Math.min(canvas.width/1920,canvas.height/1080),.3*ratio)
  }
  resize();window.onresize=resize
  // One moment of the game: `dt` seconds later than the last.
  s.tick=dt=>{
    lake.time=(lake.time??0)+dt
    s.advance(dt)
    views.update(dt,shot())
    const [w,h]=engine.canvasSize
    const view=engine.lens.project(w,h)
    // Feet, hands and tackle belong to the same moment.
    for(const actor of actors)actor.pose()
    stage.update(s,actors,view,splash)
    engine.render(lake.time)
    s.project=(x,y,z)=>{const [u,v,away]=toScreen(view,site(x,y,z));return [u/w*canvas.width/s.unit,v/h*canvas.height/s.unit,away>0]}
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height)
    ctx.setTransform(s.unit,0,0,s.unit,0,0)
    paint(ctx,s,lake.icons,canvas.width/s.unit,canvas.height/s.unit)
  }
  // On a busy machine the light is traced a little smaller, so that the play stays smooth. Only frames that
  // trace count: a finished image costs next to nothing. `?full` in the address keeps every pixel.
  const SHARP=new URLSearchParams(location.search).has('full')?[1]:[1,.82,.66]
  let level=0,busy=0,count=0,calm=0
  function pace(gap){
    if(gap>250||engine.samples>engine.settle){busy=count=0;return}
    busy+=gap;count++
    if(busy<900)return
    const usual=busy/count
    busy=count=0
    calm=usual<20?calm+1:0
    if(usual>42&&level<SHARP.length-1)level++
    else if(calm>3&&level>0){level--;calm=0}
    engine.scale=SHARP[level]
  }
  function frame(now){
    if(!lake.paused){const dt=clamp((now-last)/1000,0,.1);if(dt>.004){pace(now-last);last=now;s.tick(dt)}}
    else last=now
    lake.raf=requestAnimationFrame(frame)
  }
  s.run=()=>{last=performance.now();lake.raf=requestAnimationFrame(frame)}
  return s
}
