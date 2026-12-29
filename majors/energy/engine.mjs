const mean=a=>a.reduce((s,n)=>s+n,0)/a.length;
const round=n=>Math.round(n*100)/100;
function median(a){
  const sorted=[...a].sort((a,b)=>a-b),m=sorted.length>>1;
  return sorted.length%2?sorted[m]:(sorted[m-1]+sorted[m])/2;
}
function forecast(history,type){
  return type==='Weekly'?history.at(-7):mean(history.slice(-7));
}
export function analyse({data,rate,reduction,threshold}){
  const valid=(v,max)=>/^\d+(\.\d+)?$/.test(String(v))&&+v<=max;
  if(!valid(rate,10000)||!valid(reduction,100)||!valid(threshold,1000)||+threshold<=0)throw Error('Check the tariff, reduction and alert threshold.');
  const rows=data.trim().split(/\r?\n/).map((line,i)=>{
    const [day,kwh,...extra]=line.split(',').map(v=>v.trim());
    if(extra.length||!/^\d{4}-\d{2}-\d{2}$/.test(day)||!Number.isFinite(Date.parse(day))||new Date(day).toISOString().slice(0,10)!==day||!valid(kwh,1e8))throw Error('Invalid date or kWh on line '+(i+1)+'.');
    return {day,kwh:+kwh};
  });
  if(rows.length<21||rows.length>730)throw Error('Enter 21 to 730 consecutive daily readings.');
  rows.forEach(({day},i)=>{if(i&&Date.parse(day)-Date.parse(rows[i-1].day)!==86400000)throw Error('Missing, duplicate or unordered day near '+day+'.')});
  const values=rows.map(r=>r.kwh);
  for(let i=7;i<rows.length;i++){
    const base=median(values.slice(i-7,i));
    rows[i].baseline=base;
    rows[i].alert=values[i]>base*(1+threshold/100)+1e-8;
  }
  const methods=['Weekly','Rolling mean'];
  // Select the model on earlier days, then score on a separate final week.
  const score=(type,start,end)=>mean(values.slice(start,end).map((v,i)=>
    Math.abs(v-forecast(values.slice(0,start+i),type))));
  const split=rows.length-7;
  const metrics=methods.map(type=>({type,validation:score(type,7,split),test:score(type,split,rows.length)}));
  metrics.sort((a,b)=>a.validation-b.validation);
  const history=values.slice(),ahead=[];
  for(let i=1;i<=7;i++){
    const prediction=forecast(history,metrics[0].type);
    history.push(prediction);
    ahead.push({day:new Date(Date.parse(rows.at(-1).day)+i*86400000).toISOString().slice(0,10),kwh:round(prediction)});
  }
  const total=values.reduce((a,b)=>a+b,0),next=ahead.reduce((s,r)=>s+r.kwh,0);
  return {rows,metrics,ahead,total:round(total),next:round(next),cost:round(total*rate),
    saving:round(next*rate*reduction/100),alerts:rows.filter(r=>r.alert)};
}
