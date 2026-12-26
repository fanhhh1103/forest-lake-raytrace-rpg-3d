import {Quaternion,Vector3} from 'three'
import {Actor} from '../../engine/crowd.js'
import {Skeleton} from '../../engine/model.js'
import {readPack} from '../../engine/pack.js'
import {site,spots} from '../scene/lakeside.js'
const images=import.meta.glob('../assets/crew/*.jpg',{eager:true,query:'?url',import:'default'})
export const names=['大肥鱼','哈基米','小克','白龙','Grok 娘']
export const face=(x,z)=>Math.PI*1.25+Math.atan2(x,z)
export async function loadCrew(engine,loader,onStep,onBytes){
  const {world,crowd}=engine
  let done=0
  // All five arrive side by side.
  return Promise.all(['feiyu','hakimi','xiaoke','bailong','grok'].map(async(id,index)=>{
    const path='../assets/crew/'+id
    const [pack,picture]=await Promise.all([readPack('./lake/crew-'+id+'.pack',{signal:loader.signal,onBytes}),loader.bytes(images[path+'.jpg'],onBytes)])
    const coat=await world.coat(await createImageBitmap(new Blob([picture])))
    const skeleton=Skeleton.restore(pack.info,pack.get)
    const actor=new Actor(skeleton,crowd.mesh({vertices:pack.get('vertices').slice().buffer,indices:pack.get('indices').slice()},{coat:crowd.coatOf(coat)}))
    actor.scale=id==='feiyu'?2.30:2.02
    actor.heading=face(0,1)
    actor.position=site(0,.11,4.65)
    if(index){
      const [x,z]=spots[index-1]
      actor.position=site(x,.11,z)
    }
    steps(skeleton)
    // Rotate in the parent joint frame, retaining the rigged facial and hair motion.
    const [head,left,right,...torso]=['Head','LeftArm','RightArm','Hips','Spine','Chest'].map(n=>skeleton.names.indexOf(n)*4)
    // Stretches an arm in a direction of her own frame (x to her left, z ahead), however the torso sways.
    const point=(q,arm,{direction,share})=>{
      const chest=torso.reduce((sum,at)=>sum.multiply(new Quaternion().fromArray(q,at)),new Quaternion())
      const before=new Quaternion().fromArray(q,arm),after=chest.clone().multiply(before)
      const bone=new Vector3(0,1,0).applyQuaternion(after)
      after.premultiply(new Quaternion().setFromUnitVectors(bone,direction)).premultiply(chest.invert())
      before.slerp(after,share).toArray(q,arm)
    }
    skeleton.gesture=q=>{
      const tilt=actor.tilt??-.145
      let u=Math.sin(tilt),v=Math.cos(tilt)
      const [x,y,z,w]=q.subarray(head,head+4)
      q.set([x*v+w*u,y*v-z*u,z*v+y*u,w*v-x*u],head)
      for(const joint of [left,right]){
        const a=joint===left?actor.liftL:actor.liftR
        if(!a)continue
        const [x,y,z,w]=q.subarray(joint,joint+4)
        u=Math.sin(.5*a);v=Math.cos(.5*a)
        q.set([x*v-y*u,y*v+x*u,z*v+w*u,w*v-z*u],joint)
      }
      if(actor.reach?.share)point(q,right,actor.reach)
    }
    onStep?.(++done/5,names[index])
    return actor
  }))
}
function steps(skeleton){
  // Swing opposite limbs in the armature's parent space, preserving the bind rotations.
  const tracks=[]
  for(const [name,swing] of [['LeftLeg',.61],['RightLeg',-.61],['LeftArm',-.39],['RightArm',.39]]) {
    const joint=skeleton.names.indexOf(name)
    const [x,y,z,w]=skeleton.rest.rotation.slice(joint*4,joint*4+4)
    const times=Float32Array.from({length:33},(_,i)=>i/32)
    const values=new Float32Array(times.length*4)
    times.forEach((t,i)=>{
      const a=.5*swing*Math.sin(2*Math.PI*t),s=Math.sin(a),c=Math.cos(a)
      values.set([c*x+s*w,c*y-s*z,c*z+s*y,c*w-s*x],4*i)
    })
    tracks.push({joint,path:'rotation',times,values})
  }
  skeleton.clips.step={seconds:1,tracks}
}
