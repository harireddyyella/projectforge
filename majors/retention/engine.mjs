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
  "a": 50,
  "b": 65,
  "c": 50,
  "d": 3,
  "e": 3,
  "data": "S1,90,96,0,0\nS2,45,32,8,1\nS3,80,90,1,0\nS4,60,40,5,1\nS5,70,80,2,0\nS6,48,75,5,1\nS7,79,66,0,0\nS8,68,52,3,1\nS9,60,55,1,0\nS10,95,99,0,0\nS11,57,36,6,1\nS12,83,75,1,0\nS13,75,78,0,1\nS14,40,45,4,0\nS15,64,52,3,1"
};
const width=5;
function features([att,work,missed]){return [pct(att)/100,pct(work)/100,Math.min(10,num(missed,0,365,true))/10]}
function fit(rows,e){
 const k=num(e,1,rows.length,true);
 return x=>{
  const nearest=rows.map(r=>({...r,distance:Math.hypot(...r.x.map((v,j)=>x[j]-v))})).sort((a,b)=>a.distance-b.distance).slice(0,k);
  return {score:mean(nearest.map(r=>r.y)),table:['Reference group',['Alias','Distance','Withdrew'],nearest.map(r=>[r.id,round(r.distance),r.y])]};
 };
}
const flag=x=>num(x,0,1,true);
export function analyse({a,b,c,d,e,data}){
 const threshold=pct(a);
 const list=parse(data,width,10,500).map(([id,...v])=>{
  const y=flag(v.pop());return {id,x:features(v),y};
 });
 const cut=Math.floor(list.length*0.7),train=list.slice(0,cut),test=list.slice(cut);
 check(new Set(train.map(r=>r.y)).size===2,'Include both labels in the training portion.');
 const predict=fit(train,e);
 const query=predict(features([b,c,d,e]));
 const scores=test.map(r=>[r,predict(r.x).score]);
 const checks=scores.map(([r,s])=>[r.id,r.y,round(s*100),s*100>=threshold?1:0]);
 const missed=checks.filter(r=>r[1]&&!r[3]).length,wrong=checks.filter(r=>!r[1]&&r[3]).length;
 const correct=checks.length-missed-wrong;
 return {title:'Review cutoff '+threshold+'% · '+(query.score*100>=threshold?'Review':'Below cutoff'),
 stats:[['Model score',round(query.score*100)+'%'],['Holdout accuracy',round(100*correct/checks.length)+'%'],['Training rows',cut]],
 note:'Held out '+checks.length+' · Missed '+missed+' · False alarms '+wrong+'. Scores are classroom estimates.',
 tables:[query.table,['Unseen examples',['Alias','Label','Score %','Prediction'],checks]]};
}
