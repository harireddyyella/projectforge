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
export const sample={a:85,b:78,c:80,d:3,data:`S01,90,84,82,86
S02,60,55,65,58
S03,88,76,82,79
S04,71,60,70,68
S05,99,97,94,96
S06,83,80,77,81
S07,62,75,70,74
S08,74,88,80,82
S09,82,76,81,77
S10,95,86,90,92`};
export function analyse({a,b,c,d,data}){
 const query=[a,b,c].map(pct);
 const rows=parse(data,5,5,150).map(([id,x,y,z,r])=>({id,x:[x,y,z].map(pct),score:pct(r)}));
 const k=num(d,1,rows.length-1,true);
 function nearest(x,pool){
  return pool.map(r=>({...r,dist:Math.hypot(...x.map((v,i)=>v-r.x[i]))})).sort((u,v)=>u.dist-v.dist).slice(0,k);
 }
 const near=nearest(query,rows);
 const prediction=mean(near.map(r=>r.score));
 const checks=rows.map(r=>{
  const rest=rows.filter(v=>v!==r);
  const estimate=mean(nearest(r.x,rest).map(v=>v.score));
  return [r.id,r.score,round(estimate),Math.abs(estimate-r.score),Math.abs(r.score-mean(rest.map(v=>v.score)))];
 });
 const error=mean(checks.map(r=>r[3])),base=mean(checks.map(r=>r[4]));
 return {prediction,error,base,title:k+' neighbours · predicted exam score',stats:[['Estimated %',round(prediction)],['Model MAE',round(error)],['Baseline MAE',round(base)]],
 note:'Mean absolute error (MAE) is in percentage points. '+(error<base?'The model beat the mean on these records.':'The model did not beat the mean.'),
 tables:[['Closest records',['ID','Distance','Exam %'],near.map(r=>[r.id,round(r.dist),r.score])],['Leave-one-out validation',['ID','Actual','Estimate','Error','Baseline error'],checks.map(r=>[...r.slice(0,3),round(r[3]),round(r[4])])]]};
}
