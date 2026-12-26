// Shop-local metres. Positive z faces out from the shop onto the lake.
export const site=(x,y,z)=>[-471-(x+z)*Math.SQRT1_2,10.45+y,141+(x-z)*Math.SQRT1_2]
export const bridgeHeight=x=>.11+1.52*Math.max(0,1-x*x/25)
export const docks=[[0,8.55,0,11.9],[-7.4,14,-4,14],[7.4,14,4,14]]
export const counter=[0,3.9]
export const camp=[7.8,3.2]
export const loop=[[0,4.9],[10.9,4.9],[10.9,14],[10.9,21.6],[0,21.6],[-10.9,21.6],[-10.9,14],[-10.9,4.9]]
export const spots=[[-1.8,4.18],[-3.1,21.62],[12.78,14.2],[6.15,3.51]]
export function ground(x,z){return Math.abs(z-21.6)<=1.25?bridgeHeight(x):.11}
// The open livewell in front of the shop, in shop-local metres: its middle, half its inner size, and
// how high its floor and its water stand. Keep in step with terrain.wgsl.
export const TANK={middle:[-3.12,3.69],half:[.95,.56],floor:.17,level:.68}
