import { BoxGeometry,CylinderGeometry,SphereGeometry,TorusGeometry,Color,Vector3,Matrix4,Quaternion } from 'three'
export const V=(x=0,y=0,z=0)=>new Vector3(x,y,z)
export const unitY=V(0,1,0)
export const along=(a,b)=>new Quaternion().setFromUnitVectors(unitY,b.clone().sub(a).normalize())
export const TAU=Math.PI*2
export function matrix(p,q=new Quaternion(),scale=1){
  return new Matrix4().compose(p,q,typeof scale==='number'?V(scale,scale,scale):scale)
}
export function pose(x,y,z,angle=0,scale=1){return matrix(V(x,y,z),new Quaternion().setFromAxisAngle(unitY,angle),scale)}
// Native engine layout: 40 bytes per vertex. UV.x selects a finish on unskinned geometry,
// UV.y carries a second coordinate for the few textured finishes (tag 100 and up).
export class Batch {
  constructor(count=2048){
    this.count=0;this.indices=[];this.alloc(count)
  }
  alloc(n){
    const v=new ArrayBuffer(n*40)
    if(this.data)new Uint8Array(v).set(new Uint8Array(this.data))
    this.data=v;this.f=new Float32Array(v);this.u=new Uint16Array(v);this.b=new Int8Array(v)
  }
  point(x,y,z,nx,ny,nz,c,m=0,k=1,w=0){
    const i=this.count++
    if(i*40>=this.data.byteLength)this.alloc(i*2)
    const f=this.f,b=this.b,u=this.u,j=i*10
    f[j]=x;f[j+1]=y;f[j+2]=z;f[j+6]=m;f[j+7]=w
    b[i*40+12]=Math.round(nx*127);b[i*40+13]=Math.round(ny*127);b[i*40+14]=Math.round(nz*127)
    u[i*20+8]=Math.min(65535,c.r*65535*k);u[i*20+9]=Math.min(65535,c.g*65535*k);u[i*20+10]=Math.min(65535,c.b*65535*k)
    return i
  }
  geo(g,p,c,m=0,q){
    if(q)g.applyQuaternion(q)
    const base=this.count,col=new Color(c),a=g.attributes.position,n=g.attributes.normal
    for(let i=0;i<a.count;i++)this.point(p.x+a.getX(i),p.y+a.getY(i),p.z+a.getZ(i),n.getX(i),n.getY(i),n.getZ(i),col,m)
    if(g.index)for(const i of g.index.array)this.indices.push(base+i)
    else for(let i=0;i<a.count;i++)this.indices.push(base+i)
    return this
  }
  // Geometry already in place. `paint` is a colour, or (x,y,z,i)=>Color for vertex colours.
  // `uv` optionally returns [u,v] for textured finishes.
  shape(g,paint,m=0,mat=null,uv=null){
    if(mat)g.applyMatrix4(mat)
    if(!g.attributes.normal)g.computeVertexNormals()
    const base=this.count,a=g.attributes.position,n=g.attributes.normal,fixed=typeof paint==='function'?null:new Color(paint)
    const t=uv&&g.attributes.uv
    for(let i=0;i<a.count;i++){
      const x=a.getX(i),y=a.getY(i),z=a.getZ(i)
      const c=fixed||paint(x,y,z,i)
      let tag=m,w=0
      if(uv){const [s,r]=uv(t?t.getX(i):0,t?t.getY(i):0,x,y,z);tag=m+Math.min(.999,Math.max(0,s));w=r}
      this.point(x,y,z,n.getX(i),n.getY(i),n.getZ(i),c,tag,1,w)
    }
    if(g.index)for(const i of g.index.array)this.indices.push(base+i)
    else for(let i=0;i<a.count;i++)this.indices.push(base+i)
    return this
  }
  ball(x,y,z,w,h,d,c,m=0,res=12){return this.geo(new SphereGeometry(1,res,Math.max(4,res>>1)).scale(w,h,d),V(x,y,z),c,m)}
  box(x,y,z,w,h,d,c,m=0,tilt=0){return this.geo(new BoxGeometry(w,h,d).rotateZ(tilt),V(x,y,z),c,m)}
  bar(a,b,r,t,c,m=0,n=10){return this.geo(new CylinderGeometry(t,r,a.distanceTo(b),n),a.clone().lerp(b,.5),c,m,along(a,b))}
  ring(p,r,tube,normal,c,m=0){return this.geo(new TorusGeometry(r,tube,6,24),p,c,m,new Quaternion().setFromUnitVectors(V(0,0,1),normal.clone().normalize()))}
  finish(){return {vertices:this.data.slice(0,this.count*40),indices:Uint32Array.from(this.indices)}}
}
