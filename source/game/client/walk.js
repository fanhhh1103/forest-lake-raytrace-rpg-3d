import {ground} from '../scene/lakeside.js'
export const distance=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
export const paths=[
  [-10.98,10.98,3.99,5.44],[-2.45,2.4,3.62,5.21],
  [-.91,.91,5.1,8.83],[-11.56,-10.1,4.1,21.87],[10.1,11.56,4.1,21.87],
  [-11.6,11.6,21,22.19],[-11,-7.32,13.2,14.83],[7.32,14.78,13.2,14.83],
  [5.02,9.43,2.76,5.11],[12.31,14.75,12,15.12],[-13.97,-10.8,5,5.4],[-13.77,-13.03,5,14.23],[-13.6,-10.9,13.7,14.32]
]
const blocks=[[-3.12,3.68,1.14],[7.8,3.2,1.0],[13.93,14.54,.88],[-1.8,4.18,.64],[6.15,3.51,.62],[12.78,14.2,.57]]
export function pass(x,z){
  return paths.some(([l,r,b,f])=>x>=l&&x<=r&&z>=b&&z<=f)
    && !blocks.some(([u,v,r])=>(u-x)**2+(v-z)**2<r*r)
}
function direct(a,b){
  const dx=b[0]-a[0],dz=b[1]-a[1]
  for(const [x,z,r] of blocks){
    const t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)))
    if(Math.hypot(a[0]+dx*t-x,a[1]+dz*t-z)<r)return false
  }
  const spans=[]
  for(const [l,r,back,front] of paths){
    if((!dx&&(a[0]<l||a[0]>r))||(!dz&&(a[1]<back||a[1]>front)))continue
    const u=dx?(l-a[0])/dx:0,v=dx?(r-a[0])/dx:1
    const p=dz?(back-a[1])/dz:0,q=dz?(front-a[1])/dz:1
    const low=Math.max(0,Math.min(u,v),Math.min(p,q)),high=Math.min(1,Math.max(u,v),Math.max(p,q))
    if(low<=high)spans.push([low,high])
  }
  let reach=0
  for(const [low,high] of spans.sort((a,b)=>a[0]-b[0])){
    if(low>reach)return false
    reach=Math.max(reach,high)
  }
  return reach>=1
}
// Only a few thousand walkable cells. One search also finds the nearest
// reachable plank when a tap falls on water or on a railing.
export function route(start,end){
  if(direct(start,end))return [end]
  const queue=[start],parents=[-1],seen=new Set()
  let best=0,minimum=distance(start,end)
  for(let i=0;i<queue.length;i++){
    const [x,z]=queue[i]
    for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const nx=Math.round(4*x+u)/4,nz=Math.round(4*z+v)/4
      const id=nx*1000+nz
      if(seen.has(id)||!pass(nx,nz))continue
      seen.add(id)
      const d=distance([nx,nz],end)
      if(d<minimum){best=queue.length;minimum=d}
      queue.push([nx,nz]);parents.push(i)
    }
  }
  // Recover the bends without skipping across any corner.
  const raw=[]
  for(let i=best;i>0;i=parents[i])raw.unshift(queue[i])
  const steps=[]
  for(let from=start,i=0;i<raw.length;){
    let j=raw.length-1
    while(j>i&&!direct(from,raw[j]))j--
    from=raw[j];steps.push(from);i=j+1
  }
  if(minimum>.00001&&minimum<.42&&pass(...end)&&direct(steps.at(-1)||start,end))steps.push(end)
  return steps
}
export function step(pos,dx,dz){
  const [x,z]=pos
  if(pass(x+dx,z+dz))return [x+dx,z+dz]
  if(dx&&pass(x+dx,z))return [x+dx,z]
  if(dz&&pass(x,z+dz))return [x,z+dz]
  return pos
}
export function floor(x,z){
  if(x<-12)return -.15
  return ground(x,z)
}
