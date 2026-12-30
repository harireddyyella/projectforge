export const sample={area:1250,rooms:3,age:6,penalty:1,data:`train,600,1,20,24
train,800,2,12,36
train,900,2,4,44
train,1050,2,9,47
train,1150,3,8,54
train,1200,2,3,57
train,1300,3,11,56
train,1500,3,4,72
train,1600,4,5,78
train,1800,3,2,86
train,1950,4,8,89
train,2100,4,1,101
test,750,1,14,32
test,1100,2,10,49
test,1400,3,7,65
test,1700,4,2,82`};
const avg=x=>x.reduce((a,b)=>a+b,0)/x.length;
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function solve(rows){
 for(let i=0;i<3;i++){
  const pivot=rows[i][i];
  const scale=rows[i].map(x=>x/pivot);
  rows=rows.map((r,j)=>j===i?scale:r.map((x,k)=>x-r[i]*scale[k]));
 }
 return rows.map(r=>r[3]);
}
function valid([a,b,c]){return a>=100&&a<=50000&&Number.isInteger(b)&&b>=1&&b<=30&&c>=0&&c<=200}
export function analyse({area,rooms,age,data,penalty}){
 const query=[Number(area),Number(rooms),Number(age)],lambda=Number(penalty);
 if(!valid(query)||!String(age).trim()||!(lambda>=0.01&&lambda<=100))throw Error('Check area, rooms, age and regularization.');
 const train=[],test=[],seen=new Set();
 for(const line of data.trim().split(/\r?\n/)){
  const [part,...cells]=line.split(',').map(s=>s.trim());
  const [a,b,c,y]=cells.map(Number),x=[a,b,c];
  if(!['train','test'].includes(part)||cells.length!==4||cells.includes('')||!valid(x)||!(y>0&&y<=100000))throw Error('Check each split, property and price in lakhs.');
  const key=[...x,y].join(',');
  if(seen.has(key))throw Error('Duplicate property record. Check for data leakage.');
  seen.add(key);
  if(seen.size>1000)throw Error('Use up to 1,000 rows.');
  (part==='train'?train:test).push({x,y});
 }
 if(train.length<6||test.length<2)throw Error('Supply at least six training and two test rows.');
 const columns=query.map((_,i)=>train.map(r=>r.x[i]));
 const means=columns.map(avg),sd=columns.map((c,i)=>Math.sqrt(avg(c.map(x=>(x-means[i])**2)))||1);
 const z=x=>x.map((v,i)=>(v-means[i])/sd[i]);
 const base=avg(train.map(r=>r.y)),X=train.map(r=>z(r.x));
 const weights=solve(query.map((_,j)=>[...query.map((_,k)=>X.reduce((s,row)=>s+row[j]*row[k],j===k?lambda:0)),X.reduce((s,row,i)=>s+row[j]*(train[i].y-base),0)]));
 const predict=x=>base+dot(z(x),weights);
 const results=test.map(r=>({...r,pred:predict(r.x)}));
 const mae=avg(results.map(r=>Math.abs(r.y-r.pred))),baseline=avg(test.map(r=>Math.abs(r.y-base)));
 const bounds=columns.map(c=>[Math.min(...c),Math.max(...c)]);
 const outside=query.some((v,i)=>v<bounds[i][0]||v>bounds[i][1]);
 return {query,weights,bounds,base,estimate:predict(query),outside,parts:z(query).map((v,i)=>v*weights[i]),results,mae,baseline};
}
