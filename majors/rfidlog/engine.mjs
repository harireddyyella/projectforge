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
  "a": 5,
  "b": "R1,R2,R3,R4,R5",
  "data": "15,R1\n30,R2\n40,R2\n90,Visitor\n300,R3\n480,R4"
};
export function analyse({a,b,c,d,data}){
 const limit=num(a,0,1440),ids=b.split(',').map(s=>s.trim());
 check(ids.length<=500&&ids.every(x=>x&&x.length<=48)&&new Set(ids).size===ids.length,'Use unique roster IDs.');
 const trace=rows(data,2,true),groups=new Map(group(trace));
 const roster=ids.map(id=>{
  const list=groups.get(id)||[];
  return [id,list[0]?.[0]??'—',list.length,list.length===0?'Absent':list[0][0]>60*limit?'Late':'On time'];
 });
 const unknown=trace.filter(r=>!ids.includes(r[1]));
 return {title:'Late after '+limit+' min',stats:[['Present',roster.filter(r=>r[2]).length],['Late',roster.filter(r=>r[3]==='Late').length],['Unknown scans',unknown.length]],tables:[['Roll sheet',['Tag','First second','Scans','Status'],roster],['Unmatched',['Second','Tag'],unknown]]};
}
