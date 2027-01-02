function check(ok,message){
 if(!ok) throw Error(message);
}
function num(value,min,max,whole=false){
 const n=Number(value);
 check(String(value??'').trim() && Number.isFinite(n) && n>=min && n<=max && (!whole||Number.isInteger(n)),
   'Expected '+(whole?'a whole number':'a number')+' from '+min+' to '+max+'.');
 return n;
}
function parse(data,width,min,max){
 const seen=new Set(),lines=data.trim().split(/\r?\n/);
 check(lines.length>=min&&lines.length<=max,'Use '+min+' to '+max+' rows.');
 return lines.map((line,i)=>{
  const parts=line.split(',').map(s=>s.trim());
  check(parts.length===width && parts.every(x=>x&&x.length<=60)&&!seen.has(parts[0]),'Check row '+(i+1)+' for missing fields, long values or a repeated ID.');
  seen.add(parts[0]);
  return parts;
 });
}
const pct=x=>num(x,0,100);
const round=x=>Math.round(x*100)/100;
const mean=a=>a.reduce((s,n)=>s+n,0)/a.length;
export const sample={
  "a": 5,
  "b": 6,
  "data": "1,104\n2,105\n3,108\n4,107\n5,106\n6,111\n7,110\n8,113\n9,116\n10,114\n11,111\n12,109\n13,112\n14,113\n15,118\n16,120\n17,118\n18,122"
};
export function analyse({a,b,data}){
 const list=parse(data,2,5,1000).map(([i,p])=>[num(i,1,1e9,true),num(p,0.0001,1e9)]);
 check(list.every(([s],i)=>!i||s===list[i-1][0]+1),'Use increasing consecutive session numbers.');
 const k=num(a,2,list.length-2,true),hold=num(b,2,list.length-k,true);
 function forecast(i){
  const y=list.slice(i-k,i).map(r=>r[1]),avg=mean(y),center=(k-1)/2;
  const slope=y.reduce((s,v,j)=>s+(j-center)*(v-avg),0)/(k*(k*k-1)/12);
  return Math.max(0,avg+slope*(k-center));
 }
 const errors=[],base=[],rows=[];
 for(let i=list.length-hold;i<list.length;i++){
  const [session,actual]=list[i],pred=forecast(i),previous=list[i-1][1];
  errors.push(Math.abs(pred-actual));base.push(Math.abs(previous-actual));
  rows.push([session,actual,round(pred),previous,round(errors.at(-1))]);
 }
 return {title:'Lookback '+k+' · '+hold+' test sessions',stats:[['Next estimate',round(forecast(list.length))],['Model MAE',round(mean(errors))],['Baseline MAE',round(mean(base))]],
 note:'Mean absolute error is in price units. '+(mean(errors)<mean(base)?'The fitted trend had lower error.':'The baseline matched or beat the fitted trend.'),
 tables:[['Walk-forward test',['Session','Actual','Trend','Previous','Absolute error'],rows]]};
}
