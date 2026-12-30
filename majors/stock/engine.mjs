export const sample={data:'5,9,4,3,6,8,2,4,12,6,5,2,1,3,8,9,10,4,5,1,2,7,9,15,3,4,2,3,7,12,5,6,14,2,4',initial:24,lead:2,point:12,lot:24,holding:1,order:35,loss:18,days:10};
export function analyse(input){
 const demand=input.data.trim().split(/,|\r?\n/).map(s=>s.trim()?Number(s):NaN);
 if(demand.length<14||demand.length>730||demand.some(x=>!Number.isInteger(x)||x<0||x>10000))throw Error('Use 14–730 daily quantities between 0 and 10,000 without gaps.');
 function read(key,min,max){
  const x=Number(input[key]);
  if(!String(input[key]).trim()||!Number.isInteger(x)||x<min||x>max)throw Error('Check '+key+' between '+min+' and '+max+'.');
  return x;
 }
 const initial=read('initial',0,100000),lead=read('lead',1,30),point=read('point',0,100000),lot=read('lot',1,100000),holding=read('holding',0,10000),order=read('order',0,10000),loss=read('loss',0,10000),days=read('days',3,demand.length-7);
 const history=demand.slice(0,-days),test=demand.slice(-days);
 function simulate(series,p,q,detail=false){
  const arrivals=[],rows=[];
  let stock=initial,pending=0,total=0,missed=0,orders=0,units=0;
  series.forEach((need,i)=>{
   const receipt=arrivals[i]||0;
   stock+=receipt;pending-=receipt;
   const sold=Math.min(need,stock),lost=need-sold;
   stock-=sold;missed+=lost;units+=need;
   const buy=stock+pending<=p?q:0;
   if(buy){orders++;arrivals[i+lead]=buy;pending+=buy}
   const cost=stock*holding+lost*loss+(buy?order:0);
   total+=cost;
   if(detail)rows.push([i+1,receipt,need,sold,lost,stock,buy,pending,cost]);
  });
  return {p,q,total,missed,orders,units,rows,pending};
 }
 const mean=history.reduce((a,b)=>a+b,0)/history.length;
 const levels=new Set([point,0]),lots=new Set([lot,1]);
 for(let i=1;i<=12;i++){
  levels.add(Math.min(100000,Math.round(mean*lead*i/6)));
  lots.add(Math.min(100000,Math.max(1,Math.round(mean*i))));
 }
 const options=[];
 for(const p of levels)for(const q of lots)options.push(simulate(history,p,q));
 options.sort((a,b)=>a.total-b.total||a.missed-b.missed||a.q-b.q||a.p-b.p);
 const best=options[0];
 return {options,history:history.length,days,base:simulate(test,point,lot,true),chosen:simulate(test,best.p,best.q,true)};
}
