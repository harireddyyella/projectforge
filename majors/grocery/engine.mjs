export const seed=()=>({budget:450,items:[
 {name:'Rice',unit:'g',stock:500,target:3000,a:500,x:38,b:1000,y:67},
 {name:'Milk',unit:'ml',stock:0,target:1500,a:500,x:30,b:1000,y:56},
 {name:'Eggs',unit:'pcs',stock:2,target:12,a:6,x:42,b:12,y:80}],history:[]});
function number(n,min=0,max=100000){
 if(!Number.isInteger(n)||n<min||n>max)throw Error('Check whole quantities and positive pack prices.');
 return n;
}
export function plan(item){
 const {name,unit,stock,target,a,x,b,y}=item;
 if(!name.trim()||name.length>45||!['g','ml','pcs'].includes(unit))throw Error('Check product name and unit.');
 number(stock,0,200000);for(const v of [target,a,x,b,y])number(v,1);
 const gap=Math.max(0,target-stock);
 let best;
 for(let small=0;small<=Math.ceil(gap/a);small++){
  const large=Math.max(0,Math.ceil((gap-a*small)/b));
  const cost=small*x+large*y,qty=small*a+large*b;
  if(!best||cost<best.cost||cost===best.cost&&qty<best.qty)best={small,large,cost,qty,gap};
 }
 return best;
}
export function update(state,action){
 const s=structuredClone(state);
 if((state.rev||0)!==action.rev)throw Error('This list changed in another tab. Check the updated list.');
 s.rev=action.rev+1;
 const {kind,index}=action;
 if(kind==='add'){
  const item=action.item;plan(item);
  if(s.items.some(r=>r.name.toLowerCase()===item.name.toLowerCase())||s.items.length>=80)throw Error('Choose a unique product name. Maximum 80 items.');
  s.items.push(item);
 }else if(kind==='budget')s.budget=number(action.value,0,10000000);
 else if(kind==='stock'){
  if(!s.items[index])throw Error('Product unavailable.');
  s.items[index].stock=number(action.value,0,200000);
 }else if(kind==='remove'){
  if(!s.items[index])throw Error('Product unavailable.');
  s.items.splice(index,1);
 }else if(kind==='buy'){
  const ids=new Set(action.ids);
  if(!ids.size)throw Error('Select at least one product.');
  const purchases=[];
  for(const i of ids){
   const item=s.items[i];if(!item)throw Error('Check selected products.');
   const {qty,cost}=plan(item);
   if(!qty)throw Error('This item is already stocked.');
   purchases.push({name:item.name,unit:item.unit,qty,cost});item.stock+=qty;
  }
  const total=purchases.reduce((a,p)=>a+p.cost,0);
  if(total>s.budget)throw Error('Over budget by ₹'+(total-s.budget)+'. Reduce selection or update the budget.');
  s.budget-=total;s.history.push({purchases,total,date:action.date});
 }else throw Error('Unknown operation.');
 return s;
}
