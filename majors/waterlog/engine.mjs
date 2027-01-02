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
  "a": 6,
  "b": 8,
  "c": 4,
  "d": 700,
  "data": "0,East,6.5,3,650\n0,West,7,2,550\n10,East,5.5,5,680\n10,West,7.1,2,730\n20,East,7.1,3,600\n20,West,7,2,780"
};
export function analyse({a,b,c,d,data}){
 const low=num(a,0,14),high=num(b,0,14),ntu=reading(c),ec=reading(d);
 check(low<high,'Minimum pH must be below maximum.');
 const trace=rows(data,5,true).map(([t,id,p,u,v])=>{
  const ph=num(p,0,14),turb=reading(u),cond=reading(v),bad=[];
  if(ph<low||ph>high)bad.push('pH');
  if(turb>ntu)bad.push('Turbidity');
  if(cond>ec)bad.push('Conductivity');
  return [t,id,ph,turb,cond,bad.join(' + ')||'Within limits'];
 });
 const sites=group(trace).map(([id,list])=>[id,list.at(-1)[0],list.at(-1)[5],list.filter(r=>r[5]!=='Within limits').length]);
 return {title:'pH range '+low+' to '+high,stats:[['Sites',sites.length],['Exceptions',sum(sites.map(r=>r[3]))],['Samples',trace.length]],tables:[['Site summary',['Site','Last minute','Latest','Flags'],sites],['History',['Minute','Site','pH','NTU','µS/cm','Check'],trace]]};
}
