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
  "a": 10,
  "b": 2,
  "data": "1,100,98\n2,110,92\n3,120,94\n4,90,89\n5,98,101\n6,100,96"
};
export function analyse({a,b,c,d,data}){
 const threshold=num(a,0,100),persist=num(b,1,1000,true);
 let prev=-1,streak=0;
 const trace=rows(data,3).map(([t,p,q])=>{
  const input=reading(p),out=reading(q),diff=input-out,loss=input?100*diff/input:0;
  if(prev+1!==t)streak=0;
  streak=loss>threshold?streak+1:0;prev=t;
  return [t,input,out,round(diff),round(loss),streak,diff<0?'Reverse discrepancy':streak>=persist?'Review unexplained loss':streak?'Watch':'Normal'];
 });
 return {title:'Threshold '+threshold+'% · '+persist+' intervals',stats:[['Input kWh',round(sum(trace.map(r=>r[1])))],['Net gap kWh',round(sum(trace.map(r=>r[3])))],['Review intervals',trace.filter(r=>r[5]>=persist).length]],tables:[['Meter reconciliation',['Interval','Input','Metered','Gap','Loss %','Run','Status'],trace]]};
}
