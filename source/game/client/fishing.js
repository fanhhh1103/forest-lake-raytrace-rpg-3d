export const fish=[
  {name:'湖畔小鲫鱼',price:40,colour:'#a8cbb7',buyer:2},
  {name:'肥美三文鱼',price:120,colour:'#fc8066',buyer:1},
  {name:'黄金大锦鲤',price:280,colour:'#ffbc38',buyer:3},
  {name:'深湖蓝鳍金枪鱼',price:450,colour:'#428ac9',buyer:3},
  {name:'落水小龙虾 Clawd',price:666,colour:'#fa492e',buyer:2}
]
export const upgrades=[['碳素鱼竿',240,'锦鲤、金枪鱼、彩蛋的概率翻倍'],['灯笼霓虹',480,'点亮栈道两侧的十二盏灯笼']]
export const newSave=()=>({basket:[],found:[],money:0,rod:false,neon:false,sold:0})
export function drawFish(rod,rand=Math.random()){
  const v=rand/(rod?2:1)
  return v<.025?4:v<.12?3:v<.25?2:rand<.68?1:0
}
export function trade(save,bounty){
  let total=0,extra=0,tip=0
  const buyers=new Set()
  for(const id of save.basket){
    const f=fish[id]
    buyers.add(f.buyer)
    total+=f.price
    if(id===bounty){buyers.add(1);extra+=f.price}
    if(id>=2){buyers.add(4);tip+=88}
  }
  save.sold+=save.basket.length
  save.money+=total+extra+tip
  save.basket=[]
  return {base:total,extra,tip,total:total+extra+tip,buyers:[...buyers]}
}
export function upgrade(save,i){
  const key=['rod','neon'][i],cost=upgrades[i][1]
  if(save[key]||save.money<cost)return false
  save.money-=cost
  save[key]=true
  return true
}
