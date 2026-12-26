// Five catches as real meshes. Fish-local frame: nose at +x, tail at -x, back at +y.
// The body runs from x=-1 to x=1 and hangs on joints along its back, so it bends as it swims.
import {BufferGeometry,Float32BufferAttribute,Shape,ExtrudeGeometry,SphereGeometry,CylinderGeometry,
  TorusGeometry,BoxGeometry,ConeGeometry,PlaneGeometry,Color,Matrix4,Quaternion,Vector3} from 'three'
import {Batch,V,TAU} from './mesh.js'
import {bySpine,join} from './joints.js'
import {noise} from './sushi.js'

const C=h=>new Color(h)
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))
const sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
const mix=(a,b,t)=>a.clone().lerp(b,clamp(t))
// Catmull-Rom through [t, halfHeight, halfWidth, centreY] keys.
function profile(keys,t){
  let i=0
  while(i<keys.length-2&&keys[i+1][0]<t)i++
  const a=keys[Math.max(0,i-1)],b=keys[i],c=keys[i+1],d=keys[Math.min(keys.length-1,i+2)]
  const u=clamp((t-b[0])/(c[0]-b[0]||1))
  return [1,2,3].map(k=>{
    const p0=a[k],p1=b[k],p2=c[k],p3=d[k]
    return .5*(2*p1+(-p0+p2)*u+(2*p0-5*p1+4*p2-p3)*u*u+(-p0+3*p1-3*p2+p3)*u*u*u)
  })
}
function body(b,keys,paint,tag,NX=64,NR=40){
  const pos=[],cols=[],idx=[]
  for(let i=0;i<=NX;i++){
    const t=i/NX,[h0,w0,yc]=profile(keys,t),h=Math.max(.004,h0),w=Math.max(.003,w0),x=-1+2*t
    for(let j=0;j<NR;j++){
      const a=j/NR*TAU,s=Math.sin(a),c=Math.cos(a)
      // Slightly squarer flanks than an ellipse, a fuller belly.
      const y=yc+h*Math.sign(s)*Math.pow(Math.abs(s),.92)
      const z=w*Math.sign(c)*Math.pow(Math.abs(c),.85)
      pos.push(x,y,z);cols.push(paint(x,y,z,s,t))
    }
  }
  for(let i=0;i<NX;i++)for(let j=0;j<NR;j++){
    const a=i*NR+j,b1=i*NR+(j+1)%NR,c=(i+1)*NR+j,d=(i+1)*NR+(j+1)%NR
    idx.push(a,c,b1,b1,c,d)
  }
  const tail=pos.length/3;pos.push(-1,profile(keys,0)[2],0);cols.push(cols[0])
  for(let j=0;j<NR;j++)idx.push(tail,j,(j+1)%NR)
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals()
  b.shape(g,(x,y,z,i)=>cols[i],tag)
}
// A thin fin from an outline. `pts` are [u,v] in the fin plane, placed by `mat`.
function fin(b,pts,mat,paint,tag,thick=.016,curved=true){
  const s=new Shape()
  s.moveTo(...pts[0])
  if(curved&&pts.length>3){
    for(let i=1;i<pts.length-1;i++){
      const [x,y]=pts[i],[u,v]=pts[i+1]
      s.quadraticCurveTo(x,y,(x+u)/2,(y+v)/2)
    }
    s.lineTo(...pts.at(-1))
  }else pts.slice(1).forEach(p=>s.lineTo(...p))
  const g=new ExtrudeGeometry(s,{depth:thick,bevelEnabled:false,curveSegments:6})
  g.translate(0,0,-thick/2)
  const local=g.attributes.position.clone()
  g.applyMatrix4(mat)
  // Fins share one membrane finish whatever the body uses.
  b.shape(g,(x,y,z,i)=>paint(local.getX(i),local.getY(i)),47)
}
const basis=(o,u,v)=>{
  const n=u.clone().cross(v).normalize()
  return new Matrix4().makeBasis(u,v,n).setPosition(o)
}
function rays(base,edge,root,count,deep=.72){
  return (u,v)=>{
    const a=Math.atan2(v-root[1],u-root[0]),r=Math.hypot(u-root[0],v-root[1])
    const k=.84+.16*Math.cos(a*count)
    return mix(base,edge,sstep(.1,.5,r)).multiplyScalar(k*(1-deep*.1))
  }
}
function eye(b,x,y,z,r,side,iris=0xd8b04a){
  const out=V(.18,.06,side).normalize()
  b.ball(x,y,z,r,r,r*.8,0xf4f0e6,39,16)
  const p=V(x,y,z).addScaledVector(out,r*.62)
  b.geo(new TorusGeometry(r*.55,r*.17,8,20),p,iris,12,new Quaternion().setFromUnitVectors(V(0,0,1),out))
  b.ball(p.x,p.y,p.z,r*.52,r*.52,r*.36,0x0b0d10,39,14)
  const h=p.clone().addScaledVector(out,r*.24).add(V(r*.18,r*.22,0))
  b.ball(h.x,h.y,h.z,r*.14,r*.14,r*.1,0xffffff,10,8)
}
function eyes(b,keys,t,r,lift=.35,iris){
  const [h,w,yc]=profile(keys,t),x=-1+2*t
  for(const side of [-1,1])eye(b,x,yc+h*lift,side*w*.86,r,side,iris)
}
function mouth(b,keys,col=0x2b1a18,open=.03){
  const [,,yc]=profile(keys,.985)
  b.ball(.985,yc-.012,0,.022,open,.045,col,0,10)
  b.geo(new TorusGeometry(.04,.012,6,14,Math.PI),V(.975,yc-.01,0),0xd9b6a8,0,new Quaternion().setFromAxisAngle(V(0,1,0),Math.PI/2))
}
function gill(b,keys,t,col){
  // A raised operculum edge as a thin arc on both flanks.
  const [h,w,yc]=profile(keys,t),x=-1+2*t
  for(const side of [-1,1]){
    const pts=[]
    for(let i=0;i<=14;i++){
      const a=-1.15+2.3*i/14
      pts.push(V(x-.05*Math.cos(a*1.3),yc+h*.82*Math.sin(a),side*w*Math.cos(a*.92)*1.01))
    }
    for(let i=0;i<pts.length-1;i++)b.bar(pts[i],pts[i+1],.011,.011,col,0,5)
  }
}
const topAt=(keys,x)=>{const [h,,yc]=profile(keys,(x+1)/2);return yc+h}
const lowAt=(keys,x)=>{const [h,,yc]=profile(keys,(x+1)/2);return yc-h}
const sideAt=(keys,x)=>profile(keys,(x+1)/2)[1]
const plane=(o)=>basis(o,V(1,0,0),V(0,1,0))
function finPair(b,keys,x,yOff,pts,paint,tag,spread=.55,down=.35){
  for(const side of [-1,1]){
    const w=sideAt(keys,x)*.9,[h,,yc]=profile(keys,(x+1)/2)
    const o=V(x,yc+h*yOff,side*w)
    const u=V(-1,-down*.4,side*.18).normalize(),v=V(0,-down,side*spread).normalize()
    fin(b,pts,basis(o,u,v),paint,tag,.012)
  }
}
function dorsal(b,keys,x0,x1,height,peak,paint,tag,rake=.25){
  const pts=[[x0,topAt(keys,x0)-.04]]
  for(let i=0;i<=10;i++){
    const t=i/10,x=x0+(x1-x0)*t
    const phase=t<peak?.5*t/peak:.5+.5*(t-peak)/(1-peak)
    const lift=height*Math.pow(Math.max(0,Math.sin(Math.PI*phase)),.8)
    pts.push([x-rake*lift,topAt(keys,x)+lift])
  }
  pts.push([x1,topAt(keys,x1)-.04])
  fin(b,pts.reverse(),plane(V(0,0,0)),paint,tag,.016)
}

function spotted(base,spots,scale,threshold,x,y){return noise(x*scale+3.1,y*scale*1.6)>threshold?spots:base}

export const FISH=[
  {name:'湖畔小鲫鱼',size:.2,mouthT:.99},
  {name:'肥美三文鱼',size:.34,mouthT:.99},
  {name:'黄金大锦鲤',size:.31,mouthT:.99},
  {name:'深湖蓝鳍金枪鱼',size:.6,mouthT:.99},
  {name:'落水小龙虾 Clawd',size:1,mouthT:0,front:true}
]

function crucian(){
  const b=new Batch(60000)
  const keys=[[0,.085,.045,0],[.12,.14,.07,0],[.3,.31,.15,.02],[.5,.43,.2,.04],[.66,.45,.21,.04],[.8,.36,.18,.02],[.9,.24,.13,0],[.965,.12,.075,-.02],[1,.01,.01,-.03]]
  const back=C(0x45603f),side=C(0xbcc9c3),belly=C(0xf5f1e3),gold=C(0xd8c27c)
  body(b,keys,(x,y,z,s,t)=>{
    let c=s>0?mix(side,back,sstep(.25,.85,s)):mix(side,mix(gold,belly,sstep(.7,.95,-s)),sstep(.05,.55,-s))
    if(Math.abs(s-.05)<.035&&t>.12&&t<.78)c=c.clone().multiplyScalar(.82)
    if(t>.8)c=c.clone().multiplyScalar(.93+.07*s)
    return c
  },30)
  const finC=C(0x9d8f80),finE=C(0xd9c9b6)
  dorsal(b,keys,-.46,.3,.3,.3,rays(finC,finE,[-.1,.2],38),30)
  fin(b,[[-.98,.07],[-1.2,.2],[-1.5,.44],[-1.44,.26],[-1.3,.06],[-1.36,0],[-1.3,-.06],[-1.44,-.26],[-1.5,-.44],[-1.2,-.2],[-.98,-.07]],plane(V()),rays(finC,finE,[-1,0],44),30)
  finPair(b,keys,.42,-.45,[[0,0],[.25,.05],[.32,.13],[.18,.17],[0,.08]],rays(C(0xc4a38a),finE,[0,0],30),30)
  finPair(b,keys,-.05,-.85,[[0,0],[.22,.04],[.26,.12],[.12,.14],[0,.06]],rays(C(0xc4a38a),finE,[0,0],30),30,.3,.8)
  fin(b,[[-.62,lowAt(keys,-.62)+.04],[-.5,lowAt(keys,-.5)-.18],[-.34,lowAt(keys,-.34)-.16],[-.3,lowAt(keys,-.3)+.04]],plane(V()),rays(finC,finE,[-.45,-.2],24),30)
  eyes(b,keys,.86,.075,.32)
  mouth(b,keys)
  gill(b,keys,.79,0x8e9a8f)
  return b.finish()
}
function salmon(){
  const b=new Batch(60000)
  const keys=[[0,.07,.045,0],[.15,.12,.07,0],[.35,.22,.13,.01],[.55,.27,.15,.02],[.72,.265,.15,.02],[.86,.2,.12,0],[.95,.12,.08,-.01],[1,.01,.01,-.02]]
  const back=C(0x5f7f8f),silver=C(0xc8d4d8),red=C(0xec5a32),belly=C(0xfae3d2),head=C(0x6f8478)
  body(b,keys,(x,y,z,s,t)=>{
    let c=s>.25?mix(silver,back,sstep(.25,.9,s)):s>-.35?mix(red,silver,sstep(-.05,.3,s)):mix(red,belly,sstep(-.4,-.85,s))
    if(t>.8)c=mix(c,head,sstep(.8,.86,t)*sstep(-.2,.4,s))
    if(s>.15&&t>.08&&t<.85&&noise(x*11,y*14+z*3)>.74)c=C(0x1b2023)
    return c
  },31)
  const finC=C(0x7d8a8c),finE=C(0xe0a07c)
  dorsal(b,keys,-.2,.24,.27,.35,rays(finC,finE,[0,.2],30),31,.4)
  fin(b,[[-.62,topAt(keys,-.62)-.03],[-.56,topAt(keys,-.56)+.07],[-.47,topAt(keys,-.47)-.03]],plane(V()),()=>C(0x6b7f88),31,.03,false)
  fin(b,[[-.98,.065],[-1.22,.2],[-1.46,.38],[-1.42,.2],[-1.32,.04],[-1.34,0],[-1.32,-.04],[-1.42,-.2],[-1.46,-.38],[-1.22,-.2],[-.98,-.065]],plane(V()),rays(C(0x6b7c84),C(0xc06a4a),[-1,0],40),31)
  finPair(b,keys,.5,-.55,[[0,0],[.26,.04],[.3,.12],[.14,.14],[0,.07]],rays(finE,C(0xf0b896),[0,0],24),31)
  finPair(b,keys,-.15,-.85,[[0,0],[.2,.03],[.24,.1],[.1,.12],[0,.05]],rays(finE,C(0xf0b896),[0,0],24),31,.3,.8)
  fin(b,[[-.6,lowAt(keys,-.6)+.04],[-.5,lowAt(keys,-.5)-.15],[-.36,lowAt(keys,-.36)-.12],[-.32,lowAt(keys,-.32)+.04]],plane(V()),rays(finE,C(0xf0c0a0),[-.45,-.2],24),31)
  eyes(b,keys,.875,.06,.3,0xc9a04a)
  // Hooked kype on the lower jaw.
  const [,,yc]=profile(keys,.99)
  b.geo(new ConeGeometry(.035,.09,10),V(1.0,yc-.05,0),0xb9a69a,0,new Quaternion().setFromAxisAngle(V(0,0,1),-2.2))
  mouth(b,keys,0x2a1816,.025)
  gill(b,keys,.8,0x4c5a55)
  return b.finish()
}
function koi(){
  const b=new Batch(90000)
  const keys=[[0,.08,.06,0],[.15,.13,.09,0],[.35,.26,.18,.02],[.55,.32,.21,.03],[.72,.31,.2,.02],[.86,.24,.17,0],[.95,.14,.11,-.02],[1,.01,.01,-.03]]
  const white=C(0xfbf6ee),red=C(0xe23a1c),gold=C(0xf4c44a),orange=C(0xff7a2a)
  body(b,keys,(x,y,z,s,t)=>{
    const n=noise(x*3.2+1.7,y*4+Math.abs(z)*1.5)+.35*s
    let c=white
    if(n>.62&&t>.1)c=red
    else if(n>.55&&t>.1)c=mix(white,orange,.6)
    if(t>.86&&s>-.1)c=n>.45?red:white
    if(s>.55&&t>.25&&t<.8&&noise(x*9,z*9+y*6)>.6)c=gold
    if(s<-.55)c=mix(c,white,.6)
    return c
  },32)
  const finW=C(0xfff2e4),finO=C(0xffa060)
  const streak=(u,v)=>{const k=noise(u*6,v*2)>.58;return (k?finO:finW).clone().multiplyScalar(.9+.1*Math.cos(Math.atan2(v,u+1)*40))}
  dorsal(b,keys,-.5,.32,.26,.3,streak,32,.3)
  // Butterfly tail with a soft, scalloped trailing edge.
  const up=[[-.98,.08],[-1.15,.22],[-1.35,.42],[-1.6,.56],[-1.85,.6],[-2.02,.5],[-2.06,.36],[-1.98,.26],[-2.0,.14],[-1.9,.06]]
  const pts=[...up,[-1.8,0],...up.map(([u,v])=>[u,-v]).reverse()]
  fin(b,pts,plane(V()),streak,32,.014)
  finPair(b,keys,.45,-.5,[[0,0],[.3,.05],[.5,.18],[.38,.3],[.1,.16],[0,.07]],streak,32,.7,.4)
  finPair(b,keys,-.1,-.85,[[0,0],[.24,.04],[.32,.15],[.14,.18],[0,.07]],streak,32,.35,.8)
  fin(b,[[-.62,lowAt(keys,-.62)+.04],[-.52,lowAt(keys,-.52)-.2],[-.36,lowAt(keys,-.36)-.18],[-.32,lowAt(keys,-.32)+.04]],plane(V()),streak,32)
  eyes(b,keys,.87,.065,.26,0x2c2c2c)
  mouth(b,keys,0x5a2a22,.035)
  const [,,yc]=profile(keys,.97)
  for(const side of [-1,1]){
    const a=V(.95,yc-.045,side*.06),m=V(1.02,yc-.12,side*.12),e=V(1.0,yc-.2,side*.15)
    b.bar(a,m,.012,.009,0xf3d2b6,0,6);b.bar(m,e,.009,.004,0xf3d2b6,0,6)
  }
  return b.finish()
}
function tuna(){
  const b=new Batch(90000)
  const keys=[[0,.045,.035,0],[.1,.08,.06,0],[.3,.24,.2,0],[.5,.34,.27,0],[.68,.34,.27,0],[.84,.26,.22,0],[.94,.15,.13,-.01],[1,.01,.01,-.02]]
  const navy=C(0x0d2350),blue=C(0x2b67b0),silver=C(0xdfe6ee),grey=C(0x9aa9b7)
  body(b,keys,(x,y,z,s,t)=>{
    let c=s>.35?mix(blue,navy,sstep(.35,.75,s)):s>-.15?mix(grey,blue,sstep(-.15,.35,s)):mix(grey,silver,sstep(-.15,-.6,s))
    if(s<.1&&s>-.55&&t>.18&&t<.72&&Math.abs(((x*9)%1+1)%1-.5)<.1&&noise(x*30,y*30)>.4)c=c.clone().multiplyScalar(1.12)
    return c
  },33)
  const dark=C(0x16264a),yellow=C(0xf2c21e)
  dorsal(b,keys,.06,.42,.12,.3,rays(dark,C(0x2c3e66),[.2,.3],20),33,.2)
  // Tall second dorsal and anal fin, mirrored sickles.
  for(const k of [1,-1]){
    const at=k>0?topAt:lowAt,x0=-.32,x1=-.08
    fin(b,[[x0,at(keys,x0)-k*.04],[x0-.02,at(keys,x0)+k*.18],[x0-.12,at(keys,x0)+k*.38],[x0+.05,at(keys,x0)+k*.2],[x1,at(keys,x1)+k*.02],[x1,at(keys,x1)-k*.04]],plane(V()),()=>k>0?C(0x2a3550):C(0x8f8a6a),33,.018)
    for(let i=0;i<8;i++){
      const x=-.42-.07*i
      if(x<-.95)break
      const y=at(keys,x)
      fin(b,[[x+.03,y-k*.02],[x-.015,y+k*.075],[x-.04,y-k*.01]],plane(V()),()=>yellow,33,.012,false)
    }
  }
  fin(b,[[-.98,.04],[-1.12,.14],[-1.3,.42],[-1.46,.66],[-1.38,.4],[-1.24,.06],[-1.24,-.06],[-1.38,-.4],[-1.46,-.66],[-1.3,-.42],[-1.12,-.14],[-.98,-.04]],plane(V()),rays(navy,C(0x2d4470),[-1.1,0],30),33,.02)
  for(const side of [-1,1])b.geo(new BoxGeometry(.24,.03,.04),V(-.93,0,side*.04),0x1c2c48,0)
  finPair(b,keys,.46,-.3,[[0,0],[.25,.02],[.52,.06],[.3,.1],[0,.06]],()=>C(0x1d2c4f),33,.5,.25)
  finPair(b,keys,.18,-.88,[[0,0],[.12,.02],[.16,.06],[.06,.08]],()=>C(0x9aa4b0),33,.3,.8)
  eyes(b,keys,.87,.075,.25,0x6a7b88)
  mouth(b,keys,0x1d2130,.022)
  gill(b,keys,.78,0x3c4c6a)
  return b.finish()
}
// Clawd, the crayfish that fell in: big glossy eyes, two pincers, and a red 403 sign.
function clawd(){
  const b=new Batch(80000)
  const shell=C(0xe84a27),deep=C(0xb32b12),light=C(0xffa266)
  const paint=(lo,hi)=>(x,y,z)=>mix(light,y>0?hi:lo,sstep(-.07,.04,y))
  const sph=(x,y,z,rx,ry,rz,p=paint(shell,deep),tag=34)=>b.shape(new SphereGeometry(1,22,14).scale(rx,ry,rz),p,tag,new Matrix4().makeTranslation(x,y,z))
  // Head and carapace with a short rostrum.
  sph(.07,.02,0,.17,.115,.12)
  b.shape(new ConeGeometry(.035,.12,10).rotateZ(-Math.PI/2),paint(shell,deep),34,new Matrix4().makeTranslation(.25,.05,0))
  b.geo(new TorusGeometry(.105,.012,6,20,Math.PI),V(.0,.03,0),0xc6371b,34,new Quaternion().setFromAxisAngle(V(0,1,0),Math.PI/2))
  // Abdomen curls slightly under, six plates.
  for(let i=0;i<6;i++){
    const x=-.1-.06*i,y=.01-.012*i*i*.3,r=.095-.009*i
    sph(x,y,0,.05,r*.85,r)
    b.geo(new TorusGeometry(r*.92,.007,5,16,Math.PI),V(x-.03,y,0),0xa52510,0,new Quaternion().setFromAxisAngle(V(0,1,0),Math.PI/2))
  }
  // Eyes on short stalks, cartoon large.
  for(const s of [-1,1]){
    b.bar(V(.15,.08,s*.05),V(.19,.26,s*.09),.022,.016,shell,34,8)
    eye(b,.2,.3,s*.095,.06,s,0x2a1a14)
  }
  // Antennae arch over the body, short enough to stay clear of whoever holds him.
  for(const s of [-1,1]){
    let p=V(.24,.07,s*.04)
    for(let i=0;i<7;i++){
      const q=p.clone().add(V(.05-.025*i,.04-.012*i,s*.03))
      b.bar(p,q,.007,.006,deep,0,5);p=q
    }
    let r=V(.24,.04,s*.03)
    for(let i=0;i<4;i++){const q=r.clone().add(V(.05,.012,s*.02));b.bar(r,q,.005,.004,deep,0,5);r=q}
  }
  // Walking legs.
  for(let i=0;i<4;i++)for(const s of [-1,1]){
    const a=V(.12-.06*i,-.05,s*.09),k=a.clone().add(V(.02,-.04,s*.08)),f=k.clone().add(V(.03,-.08,s*.02))
    b.bar(a,k,.012,.01,shell,34,6);b.bar(k,f,.01,.005,deep,34,6)
  }
  // Pincers reach forward and grip the sign.
  for(const s of [-1,1]){
    const sh=V(.16,-.01,s*.1),el=V(.24,.0,s*.2),wr=V(.33,.05,s*.2)
    b.bar(sh,el,.03,.025,shell,34,10);b.bar(el,wr,.028,.024,shell,34,10)
    sph(.4,.08,s*.19,.095,.06,.05)
    b.shape(new ConeGeometry(.033,.15,10).rotateZ(-Math.PI/2-.25),paint(shell,deep),34,new Matrix4().makeTranslation(.54,.13,s*.17))
    b.shape(new ConeGeometry(.026,.12,10).rotateZ(-Math.PI/2+.3),paint(shell,deep),34,new Matrix4().makeTranslation(.52,.04,s*.17))
    for(let k=0;k<5;k++)b.ball(.36+.03*k,.11,s*(.215+.006*k),.008,.008,.008,0xfff0d0,0,5)
  }
  return b.finish()
}
// His fan grows out of the last plate. It is a part of its own, so that it can close when he is held by it.
export const FAN=V(-.43,-.082,0)
function fan(){
  const b=new Batch(8000),paint=(x,y)=>mix(C(0xffa266),C(y>0?0xb32b12:0xe84a27),sstep(-.012,.01,y))
  for(let i=-2;i<=2;i++)b.shape(new SphereGeometry(1,14,8).scale(.066-.006*Math.abs(i),.011,.03).translate(-.066,0,0),paint,34,new Matrix4().makeRotationY(i*.4).setPosition(FAN.x,FAN.y-.003*Math.abs(i),0))
  return b.finish()
}
// Joints lie along the back, from behind the tail to the nose. The crayfish is stiff but for his fan.
export const SPINE=[-1.55,-1.2,-.85,-.5,-.15,.2,.55,1]
const lift=new Matrix4().makeTranslation(.6,.02,0)
// `board` is the red 403 sign that Clawd holds out, see signs.js.
export function fishMeshes(board){
  const swim=[crucian(),salmon(),koi(),tuna()].map(mesh=>bySpine(mesh,SPINE,0))
  return [...swim,join([{mesh:clawd()},{mesh:board,matrix:lift},{mesh:fan(),joint:1}])]
}
// Mouth or claw point that the line ties to, fish-local.
export const mouthOf=i=>i===4?V(.56,.02,0):V(1.0,0,0)
