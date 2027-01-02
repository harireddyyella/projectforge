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
  "b": 9000,
  "c": 80,
  "d": 6,
  "e": 1,
  "data": "C1,210,3,1,0,0\nC2,9000,180,8,1,1\nC3,560,0,1,0,0\nC4,12000,225,3,1,1\nC5,2000,40,2,0,0\nC6,150,0,8,1,1\nC7,900,2,2,1,0\nC8,3500,150,6,0,1\nC9,90,1,2,0,0\nC10,6000,55,4,1,0\nC11,320,2,1,0,0\nC12,4000,18,7,1,1\nC13,7800,0,2,0,1\nC14,15000,130,6,1,0\nC15,500,9,1,0,0"
};
const width=6;
function features([v,km,count,fresh]){
 return [Math.log1p(num(v,0,1e9)),Math.log1p(num(km,0,50000)),num(count,1,10000,true),flag(fresh)];
}
function fit(rows){
 const names=['Intercept','Log amount','Log distance','Hourly count','New device'];
 const mu=rows[0].x.map((_,j)=>mean(rows.map(r=>r.x[j])));
 const sd=mu.map((v,j)=>Math.sqrt(mean(rows.map(r=>(r.x[j]-v)**2)))||1);
 const scale=x=>[1,...x.map((v,j)=>(v-mu[j])/sd[j])];
 const samples=rows.map(r=>({...r,x:scale(r.x)}));
 const sigmoid=z=>1/(1+Math.exp(-z));
 const weights=names.map(()=>0);
 const score=x=>sigmoid(weights.reduce((s,w,i)=>s+w*x[i],0));
 for(let i=0;i<300;i++){
  const errors=samples.map(r=>score(r.x)-r.y);
  weights.forEach((w,j)=>weights[j]-=0.15*(mean(samples.map((r,k)=>errors[k]*r.x[j]))+(j?0.04*w:0)));
 }
 return input=>{
  const x=scale(input);
  return {score:score(x),table:['Log odds breakdown',['Feature','Value','Weight','Effect'],names.map((n,j)=>[n,round(x[j]),round(weights[j]),round(weights[j]*x[j])])]};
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
