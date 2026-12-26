// Tackle and coins as meshes: rods that bend, float, line, coins, sparkles and hearts.
import {SphereGeometry,CylinderGeometry,TorusGeometry,BoxGeometry,ConeGeometry,OctahedronGeometry,PlaneGeometry,
  Shape,ExtrudeGeometry,Color,Matrix4,Quaternion} from 'three'
import {Batch,V,TAU} from './mesh.js'
import {noise} from './sushi.js'
import {bySpine,join,still} from './joints.js'

const T=(x,y,z)=>new Matrix4().makeTranslation(x,y,z)
const lerp=(a,b,t)=>a+(b-a)*t
const flatRing=(r,tube,seg=24)=>new TorusGeometry(r,tube,6,seg).rotateX(Math.PI/2)

// Rod-local frame: +y runs from the butt to the tip, y=0 is where the hand grips,
// the reel and guides hang on the -z side. The blank is cut into pieces so it can bend.
export function rod(kind){
  const carbon=kind==='carbon'
  const L=carbon?2.85:2.6,start=.27,N=16
  const radius=y=>lerp(carbon?.0145:.0175,carbon?.0034:.0048,Math.pow(Math.max(0,(y-start)/(L-start)),.85))
  const h=new Batch(30000)
  if(carbon){
    h.shape(new CylinderGeometry(.025,.027,.03,20),0x18191b,41,T(0,-.305,0))
    h.shape(new CylinderGeometry(.023,.025,.26,22),0xc9965e,40,T(0,-.16,0))
    h.shape(new CylinderGeometry(.021,.021,.014,20),0xd9a640,12,T(0,-.025,0))
    h.shape(new CylinderGeometry(.0175,.0175,.15,18),0x141619,41,T(0,.05,0))
    h.shape(new CylinderGeometry(.021,.021,.032,20),0xd9a640,12,T(0,.115,0))
    h.shape(new CylinderGeometry(.018,.021,.13,20),0xc9965e,40,T(0,.195,0))
    h.shape(new CylinderGeometry(.0165,.0175,.012,18),0xd9a640,12,T(0,.265,0))
    // Spinning reel under the seat.
    h.box(0,.04,-.021,.012,.07,.008,0x202326,41)
    h.bar(V(0,.04,-.022),V(0,.03,-.085),.0075,.0065,0x202326,41,8)
    h.ball(0,.02,-.108,.03,.04,.034,0x15181c,41,18)
    h.shape(new CylinderGeometry(.031,.031,.012,24).rotateZ(Math.PI/2),0xd9a640,12,T(.031,.02,-.108))
    h.shape(new CylinderGeometry(.034,.034,.05,26),0xd9a640,12,T(0,.085,-.11))
    h.shape(new CylinderGeometry(.0305,.0305,.036,26),0xf1eee2,0,T(0,.085,-.11))
    h.shape(new TorusGeometry(.043,.0035,6,24,Math.PI).rotateY(Math.PI/2),0xe8c25a,12,T(0,.085,-.11))
    h.bar(V(.035,.02,-.108),V(.075,.0,-.085),.004,.004,0x202326,41,6)
    h.ball(.08,-.004,-.082,.012,.018,.012,0xe9e1cf,0,10)
  }else{
    h.shape(new CylinderGeometry(.027,.028,.03,20),0xb8862f,12,T(0,-.305,0))
    h.shape(new CylinderGeometry(.026,.027,.27,22),(x,y)=>new Color(Math.floor((y+1)/.011)%2?0x7a2418:0x2a1712),0,T(0,-.155,0))
    h.shape(new CylinderGeometry(.024,.024,.014,20),0xb8862f,12,T(0,-.015,0))
    h.shape(new CylinderGeometry(.02,.022,.29,20),(x,y)=>new Color(Math.abs(y-.12)<.012?0x8a6a32:0xc9a45c),42,T(0,.13,0))
    h.shape(flatRing(.0225,.004),0x9a7a3a,42,T(0,.12,0))
    // Wooden drum reel.
    h.bar(V(0,.06,-.02),V(0,.06,-.066),.006,.006,0xb8862f,12,8)
    for(const x of [-.027,.027])h.shape(new CylinderGeometry(.066,.066,.01,30).rotateZ(Math.PI/2),0x5a321c,4,T(x,.06,-.112))
    h.shape(new CylinderGeometry(.046,.046,.046,26).rotateZ(Math.PI/2),0xefe4c2,0,T(0,.06,-.112))
    h.bar(V(.033,.09,-.14),V(.05,.09,-.14),.006,.006,0xb8862f,12,8)
    h.ball(.055,.09,-.14,.011,.016,.011,0x3a2214,4,10)
  }
  const guides=carbon?[.78,1.18,1.55,1.88,2.18,2.45,2.68]:[.8,1.24,1.64,1.98,2.28,2.48]
  const ferrules=carbon?[L*.36,L*.62,L*.82]:[L*.3,L*.55,L*.78]
  const nodes=[];for(let y=.42;y<L;y+=.27)nodes.push(y)
  const pieces=[]
  for(let i=0;i<N;i++){
    const y0=start+(L-start)*i/N,y1=start+(L-start)*(i+1)/N,len=y1-y0
    const b=new Batch(4000)
    const blank=carbon?(x,y)=>new Color(0x101317).lerp(new Color(0x1d2a3c),.35+.25*Math.sin((y+y0)*60)):
      (x,y,z)=>{const yy=y+y0;const k=nodes.some(n=>Math.abs(yy-n)<.012);return new Color(k?0x8d6a2f:0xd3ad66).multiplyScalar(.9+.12*noise(x*300+3,yy*14))}
    b.shape(new CylinderGeometry(radius(y1),radius(y0),len,12,2).translate(0,len/2,0),blank,carbon?41:42)
    if(!carbon)for(const n of nodes)if(n>=y0&&n<y1)b.shape(flatRing(radius(n)*1.02,radius(n)*.28,16),0x9a7434,42,T(0,n-y0,0))
    for(const f of ferrules)if(f>=y0&&f<y1){
      const r=radius(f)
      b.shape(new CylinderGeometry(r*1.32,r*1.32,.024,14),carbon?0xd9a640:0xb8862f,12,T(0,f-y0,0))
      for(const d of [-.03,.03])b.shape(new CylinderGeometry(r*1.15,r*1.15,.02,12),carbon?0x8e1b16:0x9c2a1a,0,T(0,f-y0+d,0))
    }
    for(const g of guides)if(g>=y0&&g<y1){
      const r=radius(g),ring=lerp(.026,.008,(g-.7)/(L-.7)),stand=r+ring*1.5,y=g-y0
      b.shape(new CylinderGeometry(r*1.18,r*1.18,.034,12),carbon?0xa81d18:0x9c2a1a,0,T(0,y,0))
      b.bar(V(0,y-.014,-r*.8),V(0,y,-stand),.0026,.0026,carbon?0xc3c8ce:0xc79a3c,12,5)
      b.bar(V(0,y+.014,-r*.8),V(0,y,-stand),.0026,.0026,carbon?0xc3c8ce:0xc79a3c,12,5)
      b.shape(flatRing(ring,.0032,18),carbon?0x2b2e33:0xc79a3c,12,T(0,y,-stand-ring))
      if(carbon)b.shape(flatRing(ring*.86,.0022,18),0xd4d8de,12,T(0,y,-stand-ring))
    }
    if(i===N-1){
      b.shape(flatRing(.006,.0022,12),carbon?0xd4d8de:0xc79a3c,12,T(0,len,-.008))
      b.ball(0,len,0,radius(L)*1.2,radius(L)*1.2,radius(L)*1.2,carbon?0xd9a640:0x9a2a1a,0,8)
    }
    pieces.push({mesh:b.finish(),y0,len})
  }
  // One mesh on seventeen joints along the blank. Between two of them it bends smoothly.
  const at=Array.from({length:N+1},(_,i)=>start+(L-start)*i/N)
  const mesh=bySpine(join([{mesh:h.finish()},...pieces.map(({mesh,y0})=>({mesh,matrix:T(0,y0,0)}))]),at,1)
  // Where the line runs: through every guide, as [distance along the blank, distance from it].
  const run=guides.map(g=>{const r=radius(g),ring=lerp(.026,.008,(g-.7)/(L-.7));return [g,r+ring*2.5]})
  return {kind,L,start,mesh,joints:at,run:[...run,[L,.008]]}
}
export const bobber=()=>still(float())
function float(){
  const b=new Batch(6000),r=.075
  b.shape(new SphereGeometry(r,24,10,0,TAU,0,Math.PI/2),0xe8321f,39)
  b.shape(new SphereGeometry(r,24,10,0,TAU,Math.PI/2,Math.PI/2),0xf6f2e8,39)
  b.shape(flatRing(r*1.005,.0065,28),0x1d1d1f,39)
  b.bar(V(0,r*.85,0),V(0,r+.08,0),.0065,.0055,0xf6f2e8,39,8)
  b.bar(V(0,r+.08,0),V(0,r+.17,0),.0055,.0045,0xff3b1f,10,8)
  b.ball(0,r+.175,0,.013,.013,.013,0xffc23a,10,10)
  b.bar(V(0,-r*.85,0),V(0,-r-.08,0),.005,.004,0x2a2a2a,0,6)
  b.ball(0,-r-.085,0,.008,.008,.008,0xb8bcc2,12,8)
  return b.finish()
}
// A line as one tube of rings. Every ring hangs on a joint of its own, so it can take any curve.
export const RINGS=32
export function line(colour=0xf4efdc){
  const b=new Batch(RINGS*6),SIDES=5
  const c=new Color(colour)
  for(let i=0;i<RINGS;i++)for(let k=0;k<SIDES;k++){
    const a=k/SIDES*TAU
    const v=b.point(Math.cos(a),0,Math.sin(a),Math.cos(a),0,Math.sin(a),c,45)
    if(i<RINGS-1){
      const next=i*SIDES+(k+1)%SIDES
      b.indices.push(v,v+SIDES,next,next,v+SIDES,next+SIDES)
    }
  }
  const mesh=b.finish(),bytes=new Uint8Array(mesh.vertices)
  for(let i=0;i<RINGS*SIDES;i++){bytes[i*40+32]=Math.floor(i/SIDES);bytes[i*40+36]=255}
  return mesh
}
export const coin=()=>still(money())
function money(){
  const b=new Batch(3000)
  b.shape(new CylinderGeometry(.085,.085,.016,32).rotateX(Math.PI/2),0xffc93a,12)
  b.shape(new TorusGeometry(.084,.009,8,32),0xf0a020,12)
  for(const z of [-.0085,.0085])b.shape(new TorusGeometry(.05,.0045,6,28),0xffe08a,12,T(0,0,z))
  b.box(0,0,0,.032,.032,.021,0x6a3a0c,0)
  for(const z of [-.0085,.0085])for(const [x,y] of [[0,.07],[0,-.07],[.07,0],[-.07,0]])b.ball(x*.55,y*.55,z,.008,.008,.004,0xffe9a6,12,6)
  return b.finish()
}
export const sparkle=colour=>still(star(colour))
function star(colour=0xffd75a){
  const b=new Batch(400)
  b.shape(new OctahedronGeometry(1,0).scale(.028,.1,.028),colour,10)
  b.shape(new OctahedronGeometry(1,0).scale(.1,.028,.028),colour,10)
  b.shape(new OctahedronGeometry(1,0).scale(.028,.028,.08),colour,10)
  return b.finish()
}
export const heart=()=>still(love())
function love(){
  const b=new Batch(1200)
  for(const x of [-.036,.036])b.shape(new SphereGeometry(.05,16,12).scale(1,1,.62),0xff4f7a,46,T(x,.02,0))
  b.shape(new ConeGeometry(.073,.1,20).rotateZ(Math.PI).scale(1,1,.62),0xff4f7a,46,T(0,-.045,0))
  return b.finish()
}
