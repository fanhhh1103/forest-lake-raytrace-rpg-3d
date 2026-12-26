// One mesh shared by the raster draw and the engine's voxel ray grid.
// Local z points out through the door and towards Forest Lake.
import {BoxGeometry, CylinderGeometry, SphereGeometry, PlaneGeometry, Color, Matrix4, Vector3} from 'three'

import { TessellateModifier } from 'three/examples/jsm/modifiers/TessellateModifier.js'
import { bridgeHeight, TANK } from './lakeside.js'
import { Batch } from '../props/mesh.js'
import { platter } from '../props/sushi.js'
import { letters } from '../props/letters.js'

// Returns { mesh, pieces }: one mesh for the screen, and the same split into pieces of a few metres,
// so that each gets a voxel brick fine enough for sharp shadows and mirror images.
export function sushiShop(font) {
  const pieces={}
  let batch
  const into=name=>{batch=pieces[name]??=new Batch(4096)}
  into('house')
  function part(g,x,y,z,colour,finish=0) { batch.shape(g.translate(x,y,z),colour,finish) }
  const box=(x,y,z,w,h,d,c,f=4,tilt=0)=>part(new BoxGeometry(w,h,d).rotateZ(tilt),x,y,z,c,f)
  const ball=(x,y,z,w,h,d,c,f=0)=>part(new SphereGeometry(1,16,10).scale(w,h,d),x,y,z,c,f)
  const pot=(x,y,z,r,t,h,c,f=0)=>part(new CylinderGeometry(t,r,h,16),x,y,z,c,f)
  const oak=0x80462b,beam=0x4d2b20,gold=0xe4ad56,cream=0xffebba,blue=0x164452
  // Stilted timber deck, board seams and little landing.
  for(let i=0;i<29;i++) box(0,.03,-2.7+i*.30,9.4,.16,.292,[0xb97441,0xce9159,0xb98151,0xbc7746][i%4])
  for(const i of [-4.24,-1.87,1.87,4.24]) {
    box(i,-.16,1.25,.23,.26,8.6,beam)
    for(const z of [2.5,5.45]) {
      pot(i,-1.22,z,.18,.15,3.6,oak,4)
      for(const h of [.32,.4,.48]) pot(i,h,z,.17,.17,.056,gold)
    }
  }
  for(const side of [-1,1]) for(let i=0;i<3;i++)
    box(side*4.76, .03-i*.125,1.6,.42+i*.36,.14,2.2,oak)
  // Plaster, half timber, gabled attic.
  box(0,1.78,-.15,7,3.4,4.6,0xffdea0,0)
  for(let i=0;i<11;i++) box(0,3.5+.18*i,-.15,7.05-i*.64,.18,4.6,i%2?0xbb713b:0xc97d42)
  for(const x of [-3.43,-1.14,1.14,3.43]) box(x,1.83,2.2,.19,3.46,.22,beam)
  for(const y of [.28,.69,2.68,3.42]) box(0,y,2.21,7.32,.16,.24,oak)
  for(const side of [-1,1]) {
    const x=side*2.26
    box(x,1.67,2.24,1.93,1.7,.12,beam)
    box(x,1.67,2.32,1.76,1.49,.05,0xff9e39,10)
    for(let i=-2;i<=2;i++) box(x+i*.296,1.67,2.36,.045,1.56,.05,oak)
    for(let i=-1;i<=1;i++) box(x,1.67+i*.36,2.37,1.8,.043,.04,oak)
    box(x,.9,2.46,2.07,.12,.55,oak)
    for(let i=0;i<9;i++) box(side*3.51,1.75,-2.28+i*.54,.15,3.3,.08,oak)
    for(let i=0;i<6;i++) box(side*3.55,.34+i*.24,-.15,.15,.23,4.7,0x995533)
  }
  box(0,1.38,2.21,2.05,2.58,.2,beam)
  for(let i=-4;i<=4;i++)box(i*.208,1.32,2.33,.20,2.35,.08,0xa3582e)
  for(const y of [.32,1.2,2.35])box(0,y,2.38,1.98,.1,.05,beam)
  ball(.69,1.4,2.44,.08,.08,.08,gold)
  // Short indigo noren, split into three panels under a cedar bar. Dye and letters hang in the same folds.
  for(let i=-1;i<=1;i++){
    const hang=(g,lift)=>{
      const q=g.attributes.position
      for(let k=0;k<q.count;k++){
        const u=q.getX(k),v=(.415-q.getY(k))/.83
        q.setXYZ(k,u*(1-.05*v)+i*.68,q.getY(k)+2.22,q.getZ(k)+(.012+.032*v)*Math.sin(u*19+i*2.1)+.05*v*v+2.58+lift)
      }
      g.computeVertexNormals()
      return g
    }
    const front=hang(new PlaneGeometry(.645,.83,36,14),0)
    batch.shape(front,blue,0)
    const back=hang(new PlaneGeometry(.645,.83,36,14),-.006)
    back.setIndex([...back.index.array].reverse())
    back.computeVertexNormals()
    batch.shape(back,blue,0)
    for(const [y,h] of [[-.355,.026],[-.31,.009]])batch.shape(hang(new PlaneGeometry(.645,h,36,1).translate(0,y,0),.004),cream,0)
    const [glyph]=letters(font,'寿司屋'[i+1],.44,.001,1)
    const fine=new TessellateModifier(.035,7).modify(glyph.index?glyph.toNonIndexed():glyph)
    batch.shape(hang(fine.translate(0,.035,0),.004),cream,0)
  }
  box(0,2.65,2.59,2.45,.085,.09,oak)
  // Double pitched glazed tile roof. Every shingle casts its own shadow.
  const tiles=[0x27515d,0x30585f,0x274e57,0x2d5664,0x275d66,0x335d68]
  for(const s of [-1,1]) {
    const angle=-s*Math.atan(.57)
    box(s*2.14,4.34,-.1,4.97,.25,6.36,beam,4,angle)
    for(let i=0;i<12;i++)for(let j=0;j<17;j++){
      const x=.14+i*.36
      box(s*x,5.77-.57*x,-3.11+j*.377,.498,.12,.367,tiles[Math.floor(50*Math.abs(Math.sin(i*123.2+j*4.53+s)))%6],0,angle+s*.165)
    }
    for(let j=0;j<17;j++){
      const z=-3.11+j*.377
      box(s*2.16,4.63,z,5.03,.086,.063,0x234959,0,angle)
      ball(s*4.31,3.37,z,.101,.096,.118,0x345562)
    }
    box(s*2.16,4.49,3.16,5.11,.23,.24,oak,4,angle)
    box(s*2.16,4.51,3.29,5.12,.043,.022,gold,0,angle)
    box(s*4.31,3.21,-.1,.2,.24,6.65,blue)
    box(s*3.63,1.74,2.93,.18,3.34,.18,oak)
    box(s*3.28,3.21,2.94,1.16,.18,.19,oak,4,s*.73)
    // Hanging lantern with cap, ribs and tassel.
    const x=s*2.91
    box(x,3.39,3.11,.034,.47,.034,beam)
    ball(x,2.8,3.11,.302,.418,.302,0xff511a,10)
    for(let i=-3;i<=3;i++){
      const r=.306*Math.sqrt(1-(i*.11/.419)**2)
      pot(x,2.8+i*.11,3.11,r,r,.018,0xc93615)
    }
    for(const y of [2.4,3.2])pot(x,y,3.11,.155,.155,.087,beam)
    pot(x,2.25,3.11,.057,.024,.23,0xdf3820)
  }
  box(0,5.85,0,.32,.3,6.87,blue)
  for(let j=-6;j<=6;j++) box(0,5.99,j*.53,.39,.095,.43,0x41717a)
  // Timber sign with raised gold glyphs generated in the worker.
  box(0,3.58,3.18,4.1,1.08,.15,beam)
  box(0,3.58,3.27,3.99,.98,.06,gold,0)
  box(0,3.58,3.31,3.91,.9,.04,0x54291b,0)
  for(const g of letters(font,'肥鱼日料店',.7,.06,1.07))part(g,0,3.59,3.325,0xffdf91,10)
  // Blue whale crest, eye, tail.
  ball(0,4.59,2.37,.69,.42,.19,0x2e83ac)
  ball(0,4.47,2.46,.57,.22,.13,cream)
  ball(-.31,4.67,2.57,.056,.056,.03,beam)
  for(const s of [-1,1])box(.77,4.69+s*.1,2.36,.45,.15,.13,0x3f9ebc,0,s*.62)
  // The little rooftop chimney, stone flashing and cap.
  for(let i=0;i<8;i++){
    box(2.32,4.17+i*.215,-1.3,.76,.202,.76,i%2?0x965a44:0xac6a50,0)
    box(2.32+(i%2?.14:-.14),4.17+i*.215,-.915,.018,.2,.012,0x6d4337,0)
  }
  box(2.32,5.94,-1.3,.98,.18,.96,beam)
  box(2.32,6.05,-1.3,.66,.04,.66,0x211b17,0)
  // Flower boxes at the shop windows, with trailing stems.
  for(const side of [-1,1]){
    const x=side*2.28
    box(x,1.01,2.54,1.92,.24,.32,oak)
    box(x,1.105,2.54,2,.06,.39,0xc8874c)
    for(let i=0;i<17;i++) {
      const u=x-.86+i*.105,y=1.18+.067*Math.sin(i*9),z=2.62+.09*Math.cos(i)
      ball(u,y,z,.13,.15,.11,i%3?0x46833d:0x74a035)
      ball(u,y+.112,z+.05,.069,.063,.065,[0xffb624,0xffde9f,0xf36c4e][i%3])
    }
  }
  // Lit serving counter, nigiri platters and a livewell with an actual refractive surface.
  box(0,.49,2.99,3.8,.76,.6,beam)
  box(0,.69,3.32,3.66,.086,.054,0xff9a32,10)
  box(0,.94,3.02,4,.17,.84,0xd38c4d)
  for(const [x,turn] of [[-1.24,.05],[0,0],[1.24,-.05]]){
    box(x,1.034,3.05,1.2,.018,.62,blue,0)
    platter(batch,new Matrix4().makeRotationY(turn).scale(new Vector3(1.42,1.42,1.42)).setPosition(x,1.085,3.05))
  }
  // The livewell: an open box. What stands in it is lake water to the renderer, see terrain.wgsl.
  {
    const [cx,cz]=TANK.middle,[w,d]=TANK.half,{level,floor}=TANK
    box(cx,floor-.05,cz,2*w+.16,.1,2*d+.16,0x2a4a44,0)
    for(const s of [-1,1]){
      box(cx,.42,cz+s*(d+.05),2*w+.2,.62,.1,oak)
      box(cx+s*(w+.05),.42,cz,.1,.62,2*d+.2,oak)
      box(cx,.755,cz+s*(d+.045),2*w+.26,.07,.15,0xb97441)
      box(cx+s*(w+.045),.755,cz,.15,.07,2*d+.26,0xb97441)
      box(cx,(floor+level)/2+.05,cz+s*(d-.004),2*w,level-floor+.1,.012,0x2f7f7c,0)
      box(cx+s*(w-.004),(floor+level)/2+.05,cz,.012,level-floor+.1,2*d,0x2f7f7c,0)
      for(const t of [-1,1])box(cx+s*(w+.05),.41,cz+t*(d+.05),.14,.7,.14,beam)
    }
    let seed=7
    const r=()=>(seed=(seed*16807)%2147483647)/2147483647
    for(let i=0;i<150;i++){
      const size=.022+r()*.04
      ball(cx+(r()-.5)*2*(w-.05),floor+size*.4,cz+(r()-.5)*2*(d-.05),size,size*.7,size*.9,[0xb9b09a,0x8f8a7a,0xd9cdb2,0x7f8a80,0xa08468][i%5])
    }
    for(let i=0;i<14;i++){
      const x=cx+(r()-.5)*2*(w-.1),z=cz+(i%2?-1:1)*(d-.09-r()*.08)
      for(let k=0;k<4;k++){
        const lean=(r()-.5)*.3,tall=.2+r()*.2
        batch.shape(new BoxGeometry(.018,tall,.006,1,5,1).translate(0,tall/2,0).rotateZ(lean).translate(x+k*.022,floor,z),(a,b)=>new Color(0x2f7a3c).lerp(new Color(0x7fbf4a),(b-floor)/tall),0)
      }
    }
  }
  box(-3.9,1.04,3.17,.105,.65,.1,oak)
  box(-3.9,1.33,3.37,.105,.12,.5,oak)
  box(-3.9,1.0,3.59,.05,.62,.05,0xa5f4ff,6)
  function lantern(x,y,z,r,upgrade=false){
    const mat=upgrade?11:10
    ball(x,y,z,r,r*1.22,r,upgrade?0xff8931:0xff3915,mat)
    for(const s of [-1,1])pot(x,y+s*r*1.18,z,r*.56,r*.56,r*.28,beam)
    pot(x,y-1.65*r,z,r*.13,r*.09,r*.65,gold)
  }
  for(let i=-4;i<=4;i++) {
    const x=i*.52,y=2.67+.015*i*i
    box(x,y+.19,3.3,.53,.028,.035,beam,0,.058*i)
    lantern(x,y,3.31,.141)
  }
  // The boardwalk has a clear walking lane between posts.
  const deck=[0xc8844b,0xb77541,0xa66135,0xc07e44,0xbd7542]
  function boards(x,z,w,d,along=false){
    const span=along?d:w,N=Math.ceil(span/.33),inc=span/N
    for(let i=0;i<N;i++){
      const v=-span/2+(i+.5)*inc
      box(x+(along?0:v),.023,z+(along?v:0),along?w:inc-.012,.17,along?inc-.012:d,deck[(i*7+Math.floor(Math.abs(z)))%5])
    }
    for(const side of [-1,1]){
      const dx=along?side*(w/2-.16):0,dz=along?0:side*(d/2-.16)
      box(x+dx,-.145,z+dz,along?.17:w,.21,along?d:.17,beam)
      const count=Math.ceil(span/2.1)
      for(let i=0;i<=count;i++){
        const v=(span-.27)*(i/count-.5)
        const px=x+dx+(along?0:v),pz=z+dz+(along?v:0)
        pot(px,-1.37,pz,.127,.118,3.33,oak,4)
        pot(px,.265,pz,.133,.133,.079,gold)
      }
    }
  }
  function stone(x,z){
    const grey=0x746962
    box(x,.19,z,.58,.19,.58,grey,0)
    pot(x,.63,z,.17,.116,.94,grey)
    box(x,1.08,z,.55,.14,.55,grey,0)
    box(x,1.36,z,.37,.48,.37,0xffb23e,10)
    for(const dx of [-.2,.2])for(const dz of [-.2,.2])box(x+dx,1.36,z+dz,.042,.49,.042,beam)
    pot(x,1.72,z,.52,.1,.29,grey)
    ball(x,1.95,z,.108,.119,.108,grey)
  }
  for(const s of [-1,1]){
    into(s<0?'left':'right')
    boards(s*8.37,4.74,7.34,2.25)
    boards(s*10.9,13.18,2.25,14.65,true)
    boards(s*8.5,21.6,7,2.21)
    boards(s*8.45,14,2.73,2.38)
    for(const z of [6.87,10.95,17.22,20.1])stone(s*11.82,z)
    for(const z of [7,9,11,16.9,18.92]) {
      box(s*9.94,.49,z,.102,.83,.106,oak)
      box(s*9.94,.91,z-.02,.14,.107,2.12,oak)
    }
    for(const x of [5.5,9.65])stone(x*s,22.45)
    for(let i=0;i<6;i++) {
      const x=s*(5.1+.87*i),y=3.48+.07*(i-2.5)**2
      if(i===0||i===5)box(x,2.14,5.84,.118,4.12,.128,beam)
      box(x,y+.27,5.84,.94,.032,.032,beam,0,s*.2*(i-2.5))
      lantern(x,y,5.84,.204,true)
    }
  }
  into('pier')
  boards(0,7.27,2.33,3.77,true)
  into('bridge')
  // Painted arched footbridge in the foreground.
  const red=0xc32519
  for(let i=0;i<40;i++){
    const x=-4.875+.25*i,y=bridgeHeight(x),angle=Math.atan(-3.04*x/25)
    box(x,y-.115,21.6,.25/Math.cos(angle),.23,2.22,i%2?0xce4222:0xba3119,4,angle)
    for(const z of [20.57,22.63]){
      for(const h of [-.26,.39,.9])box(x,y+h,z,.263/Math.cos(angle),h<0?.36:.116,.165,red,0,angle)
      if(i%4===0){
        box(x,y+.36,z,.167,1.44,.169,red,0)
        ball(x,y+1.127,z,.103,.135,.103,gold)
      }
    }
  }
  for(const x of [-4.55,4.55])for(const z of [20.57,22.63]) {
    pot(x,-1.35,z,.24,.21,3.39,red)
    box(x,1.54,z,.15,2.09,.15,red,0)
    lantern(x,2.64,z,.24)
  }
  // Tea pavilion set back from the waterline.
  into('pavilion')
  boards(13.59,13.7,3.15,4,true)
  for(const x of [12.25,14.9])for(const z of [11.94,15.48]){
    box(x,1.57,z,.165,3.01,.165,oak)
    box(x,.28,z,.26,.37,.26,beam)
  }
  for(let i=0;i<12;i++){
    const w=4.27-i*.318
    box(13.57,3.06+.109*i,12.2,w,.146,1.91-i*.128,i%2?blue:0x336365,0)
  }
  for(const x of [12.15,14.9])lantern(x,2.58,13.58,.227)
  pot(13.94,.56,14.54,.16,.12,.91,beam)
  pot(13.94,1,14.54,.71,.71,.12,oak)
  pot(13.79,1.17,14.46,.112,.129,.215,cream)
  pot(13.79,1.279,14.46,.103,.103,.01,0x628c32)
  // Campfire, low tables and a path of stepping stones on the bank.
  into('camp')
  boards(7.34,2.35,5.2,2.55)
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6
    ball(7.8+.53*Math.cos(a),.25,3.2+.53*Math.sin(a),.176,.145,.17,0x807160)
  }
  for(const x of [5.87,9.26]){
    box(x,.76,2.1,1.52,.128,.86,oak)
    for(const dx of [-.54,.54])box(x+dx,.43,2.1,.115,.7,.57,beam)
    box(x,.43,1.33,1.43,.23,.41,oak)
    platter(batch,new Matrix4().makeRotationY(.12*Math.sign(x-7)).scale(new Vector3(1.25,1.25,1.25)).setPosition(x,.86,2.1))
  }
  into('path')
  for(let i=0;i<14;i++) {
    const x=-13.4+.23*Math.sin(i),z=5.08+i*.74
    ball(x,-.18,z,.84,.23,.47,i%2?0x958c7b:0xb8aa92)
  }
  for(const z of [5.6,9.5,13.66])stone(-14.4,z)

  const done=Object.entries(pieces).map(([name,b])=>[name,b.finish()])
  const total=done.reduce((sum,[,m])=>sum+m.vertices.byteLength,0)
  const vertices=new Uint8Array(total),indices=new Uint32Array(done.reduce((sum,[,m])=>sum+m.indices.length,0))
  let at=0,first=0
  for(const [,m] of done){
    vertices.set(new Uint8Array(m.vertices),at)
    m.indices.forEach((v,i)=>{indices[first+i]=v+at/40})
    at+=m.vertices.byteLength;first+=m.indices.length
  }
  return {mesh:{vertices:vertices.buffer,indices},pieces:Object.fromEntries(done)}
}
