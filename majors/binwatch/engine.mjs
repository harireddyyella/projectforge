function check(ok,message){
 if(!ok) throw Error(message);
}
function num(value,min,max,whole=false){
 const n=Number(value);
 check(String(value??'').trim() && Number.isFinite(n) && n>=min && n<=max && (!whole||Number.isInteger(n)),
   'Expected '+(whole?'a whole number':'a number')+' from '+min+' to '+max+'.');
 return n;
}
const round=n=>Math.round(n*100)/100;
const reading=x=>num(x,0,1e7);
const sum=arr=>arr.reduce((a,b)=>a+b,0);
function rows(data,width,grouped=false){
 const lines=data.trim().split(/\r?\n/),seen=new Set();
 check(lines.length>=2&&lines.length<=1000,'Use 2–1000 readings.');
 return lines.map((line,i)=>{
  const fields=line.split(',').map(x=>x.trim());
  check(fields.length===width&&fields.every(x=>x&&x.length<=48),'Check fields at line '+(i+1));
  fields[0]=num(fields[0],0,1e9,true);
  const id=JSON.stringify([fields[0],grouped?fields[1]:'']);
  check(!seen.has(id),'Duplicate time for a sensor at line '+(i+1));
  seen.add(id);return fields;
 }).sort((x,y)=>x[0]-y[0]);
}
function group(data){
 const map=new Map();
 for(const row of data){
  if(!map.has(row[1]))map.set(row[1],[]);
  map.get(row[1]).push(row);
 }
 return [...map];
}
export const sample={
  "a": 80,
  "b": 6,
  "data": "0,Gate,30\n0,Lab,95\n0,Hall,40\n2,Gate,55\n2,Lab,10\n2,Hall,45\n4,Gate,85\n4,Lab,12\n4,Hall,60"
};
export function analyse({a,b,c,d,data}){
 const threshold=num(a,1,100),horizon=num(b,0,10000);
 const trace=rows(data,3,true).map(([t,id,v])=>[t,id,num(v,0,100)]);
 const summary=group(trace).map(([id,list])=>{
  check(list.length>=2,'Two observations required per bin.');
  let start=list[0],events=0;
  for(let i=1;i<list.length;i++){
   if(list[i][2]<list[i-1][2]){start=list[i];events++}
  }
  const [t,,last]=list.at(-1);
  const rate=t>start[0]?(last-start[2])/(t-start[0]):0;
  const eta=last>=threshold?0:rate?(threshold-last)/rate:Infinity;
  return [id,t,last,round(rate),events,Number.isFinite(eta)?round(eta):'Unknown',eta===0?'Collect':eta<=horizon?'Plan':rate?'Monitor':'Need data'];
 });
 return {title:'Pickup at '+threshold+'%',stats:[['Bins',summary.length],['Collect now',summary.filter(r=>r[6]==='Collect').length],['Plan soon',summary.filter(r=>r[6]==='Plan').length]],tables:[['Pickup queue',['Bin','Hour','Fill %','% / h','Drops','ETA h','Action'],summary],['Readings',['Hour','Bin','Fill %'],trace]]};
}
