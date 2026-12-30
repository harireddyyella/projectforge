export const sample={horizon:4,window:4,data:`Pens,10,14,13,15,10,16,14,17,21,17,16,25,24,22,21,22,20,24,23,24,25,28,29,30,31,29,33
Adapters,350,0,0,3,0,0,0,5,0,0,4,0,0,0,0,1,0,0,2,0,0,0,4,0,0,0,0
Notebooks,55,8,9,10,13,8,9,10,15,9,10,11,13,8,9,10,14,8,10,11,14,9,10,11,15,9,11`};
const avg=x=>x.reduce((a,b)=>a+b,0)/x.length;
export function predict(x,method,w,h=1){
 if(method==='Recent mean')return avg(x.slice(-w));
 if(method==='Seasonal')return x[x.length-w+(h-1)%w];
 if(method==='Trend'){
  const recent=avg(x.slice(-w)),prior=avg(x.slice(-2*w,-w));
  return Math.max(0,recent+(recent-prior)/w*(h+(w-1)/2));
 }
 let size=0,gap=0,prev=-1;
 x.forEach((q,i)=>{
  if(q>0){
   size=prev<0?q:0.2*q+0.8*size;
   gap=prev<0?i+1:0.2*(i-prev)+0.8*gap;
   prev=i;
  }
 });
 return gap?0.9*size/gap:0;
}
export function analyse({data,horizon,window}){
 const h=Number(horizon),w=Number(window);
 if(!Number.isInteger(h)||h<1||h>12||!Number.isInteger(w)||w<2||w>12)throw Error('Choose 1–12 future weeks and a window of 2–12.');
 const seen=new Set(),methods=['Recent mean','Seasonal','Trend','Croston SBA'];
 let n;
 const items=data.trim().split(/\r?\n/).map(line=>{
  const [name,p,...values]=line.split(',').map(v=>v.trim()),price=Number(p);
  const x=values.map(v=>v?Number(v):NaN);
  if(!name||name.length>40||seen.has(name)||!(price>0&&price<=1e6)||x.some(v=>!Number.isInteger(v)||v<0||v>1e6))throw Error('Check unique product names, positive prices and whole weekly sales.');
  if(x.length<2*w+8||x.length>260||n&&n!==x.length)throw Error('Use equal histories with '+(2*w+8)+' to 260 weeks for this window.');
  n=x.length;seen.add(name);
  if(seen.size>60)throw Error('Use up to 60 products.');
  const checks=methods.map(method=>{
   const errors=x.slice(-8).map((v,j)=>Math.abs(v-predict(x.slice(0,n-8+j),method,w)));
   return {method,validation:avg(errors.slice(0,4)),test:avg(errors.slice(4))};
  }).sort((a,b)=>a.validation-b.validation);
  const best=checks[0],forecast=Array.from({length:h},(_,i)=>predict(x,best.method,w,i+1));
  const units=avg(forecast)*h;
  return {name,price,x,checks,best,forecast,units,revenue:units*price};
 });
 const totals=Array.from({length:h},(_,i)=>items.reduce((s,r)=>s+r.forecast[i]*r.price,0));
 return {n,items,totals,revenue:totals.reduce((a,b)=>a+b,0)};
}
