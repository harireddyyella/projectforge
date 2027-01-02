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
  "a": 35,
  "b": 3,
  "data": "0,10,25\n5,16,28\n10,65,98\n15,55,88\n20,40,60\n25,12,35"
};
export function analyse({a,b,c,d,data}){
 const limit=reading(a),series=rows(data,3),size=num(b,1,series.length,true);
 const step=series[1][0]-series[0][0],fine=series.map(r=>reading(r[1]));
 const trace=series.map(([t,p,q],i)=>{
  check(t===series[0][0]+i*step,'Use equally spaced observations.');
  const avg=i+1<size?null:sum(fine.slice(i+1-size,i+1))/size;
  return [t,fine[i],reading(q),avg===null?'—':round(avg),avg!==null&&avg>limit?'Elevated average':fine[i]>limit?'Spike':'Below or equal'];
 });
 return {title:'Threshold '+limit+' · '+size+' samples',stats:[['Peak PM2.5',Math.max(...fine)],['Mean PM2.5',round(sum(fine)/fine.length)],['Elevated windows',trace.filter(r=>r[4]==='Elevated average').length]],tables:[['Particle history',['Minute','PM2.5','PM10','Rolling mean','Flag'],trace]]};
}
