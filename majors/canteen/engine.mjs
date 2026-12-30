export const menu=[['Idli plate',30,12],['Masala dosa',55,8],['Lemon rice',45,10],['Curd rice',40,7],['Lassi',25,15]];
export const windows=['12:00','12:20','12:40','13:00'];
export function seed(date){return {date,orders:[{id:1,code:'C01',slot:'12:00',state:'Queued',qty:[2,0,1,0,0],sum:105}]}}
export function inventory(s){
 const available=menu.map(m=>m[2]),slots=windows.map(()=>4);
 for(const o of s.orders)if(o.state!=='Cancelled'){
  o.qty.forEach((q,i)=>available[i]-=q);slots[windows.indexOf(o.slot)]--;
 }
 return {available,slots};
}
export function total(qty){
 if(!Array.isArray(qty)||qty.length!==menu.length||qty.some(q=>!Number.isInteger(q)||q<0||q>15))throw Error('Use whole quantities from 0 to 15.');
 return qty.reduce((sum,q,i)=>sum+q*menu[i][1],0);
}
export function update(state,a){
 const s=structuredClone(state);
 if(a.date!==s.date)throw Error('The service day changed. Review the current menu.');
 if(a.kind==='next'){
  if(s.orders.some(o=>!['Collected','Cancelled'].includes(o.state)))throw Error('Finish all open orders first.');
  const d=new Date(s.date+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+1);
  return {date:d.toISOString().slice(0,10),orders:[],past:[...(s.past||[]),...s.orders.map(o=>({...o,date:s.date}))]};
 }
 if(a.kind==='place'){
  const {qty,slot}=a,code=a.code.trim().toUpperCase(),sum=total(qty);
  if(!/^[A-Z0-9_-]{1,18}$/.test(code)||!windows.includes(slot)||!sum)throw Error('Enter a short student code, choose pickup and add an item.');
  const {available,slots}=inventory(s);
  if(!slots[windows.indexOf(slot)])throw Error('Pickup time full. Choose a different time.');
  if(qty.some((q,i)=>q>available[i]))throw Error('Insufficient portions. Reduce your quantities.');
  s.orders.push({id:s.orders.length+1,code,qty,slot,sum,state:'Queued'});return s;
 }
 const order=s.orders.find(o=>o.id===a.id);
 const allowed={Queued:['Cooking','Cancelled'],Cooking:['Ready'],Ready:['Collected']};
 if(!order||!allowed[order.state]?.includes(a.kind))throw Error('Ticket has changed or this step is unavailable.');
 order.state=a.kind;return s;
}
