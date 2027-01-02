export const sample={rain:750,temp:28,soil:6.4,depth:3,cut:2023,data:`2018,420,32,6.2,1.8
2018,850,28,6.4,4.7
2018,625,26,6.7,3.8
2019,520,33,6.1,2.1
2019,740,29,6.5,4.3
2019,1050,27,6.9,4.0
2020,390,34,6.0,1.6
2020,660,28,6.6,4.1
2020,990,31,7.1,3.5
2021,490,30,6.3,2.7
2021,810,27,6.8,4.9
2021,920,32,7.3,3.6
2022,555,29,6.5,3.1
2022,705,26,6.9,4.5
2022,880,28,6.4,4.8
2023,480,32,6.1,2.3
2023,790,28,6.7,4.6
2024,690,26,6.8,4.1
2024,960,31,7.0,3.9
2025,590,30,6.3,3.4
2025,830,27,6.8,4.8`};
export const names=['Rainfall','Temperature','Soil pH'];
const avg=rows=>rows.reduce((s,r)=>s+r.y,0)/rows.length;
export function fit(rows,depth){
 const mean=avg(rows),node={mean,n:rows.length};
 if(depth===0||rows.length<4)return node;
 let best=0,choice;
 for(let j=0;j<3;j++){
  const sorted=rows.slice().sort((a,b)=>a.x[j]-b.x[j]);
  let sum=0;
  for(let i=1;i<sorted.length;i++){
   sum+=sorted[i-1].y;
   if(i<2||sorted.length-i<2||sorted[i-1].x[j]===sorted[i].x[j])continue;
   const gain=i*sorted.length/(sorted.length-i)*(sum/i-mean)**2;
   if(gain>best+1e-9){best=gain;choice={j,i,sorted}}
  }
 }
 if(!choice)return node;
 const {j,i,sorted}=choice;
 const split=(sorted[i-1].x[j]+sorted[i].x[j])/2;
 return {...node,j,split,left:fit(sorted.slice(0,i),depth-1),right:fit(sorted.slice(i),depth-1)};
}
export function predict(tree,x){
 const path=[];let node=tree;
 while(node.left){
  const left=x[node.j]<=node.split;
  path.push(names[node.j]+(left?' ≤ ':' > ')+Number(node.split.toFixed(5)));
  node=left?node.left:node.right;
 }
 return {path,value:node.mean,n:node.n};
}
function features(arr){
 const [r,t,p]=arr;
 if(!(r>=0&&r<=10000&&t>=-30&&t<=60&&p>=0&&p<=14))throw Error('Check rainfall, temperature and pH ranges.');
 return arr;
}
export function analyse({data,depth,cut,rain,temp,soil}){
 const query=[rain,temp,soil];
 if(query.some(v=>!String(v).trim()))throw Error('Enter all three conditions.');
 const x=features(query.map(Number));
 depth=Number(depth);cut=Number(cut);
 if(!Number.isInteger(depth)||depth<1||depth>6||!Number.isInteger(cut))throw Error('Use a depth from 1 to 6 and a whole cutoff year.');
 const train=[],test=[],seen=new Set();
 for(const line of data.trim().split(/\r?\n/)){
  const fields=line.split(',').map(s=>s.trim()),[year,r,t,p,y]=fields.map(Number);
  if(fields.length!==5||fields.includes('')||!Number.isInteger(year)||year<1900||year>2200||!(y>=0&&y<=1000))throw Error('Each row needs year, rain, temperature, pH and nonnegative yield.');
  const id=[year,r,t,p,y].join(',');
  if(seen.has(id)||seen.size>=1000)throw Error('Provide up to 1,000 distinct observations.');
  seen.add(id);(year<cut?train:test).push({year,x:features([r,t,p]),y});
 }
 if(train.length<6||test.length<2)throw Error('Choose a year leaving at least six earlier and two later observations.');
 const tree=fit(train,depth),forecast=predict(tree,x);
 const checks=test.map(r=>({...r,estimate:predict(tree,r.x).value}));
 const mae=checks.reduce((s,r)=>s+Math.abs(r.y-r.estimate),0)/checks.length;
 const baseline=checks.reduce((s,r)=>s+Math.abs(r.y-tree.mean),0)/checks.length;
 const outside=names.filter((_,i)=>x[i]<Math.min(...train.map(r=>r.x[i]))||x[i]>Math.max(...train.map(r=>r.x[i])));
 const scenarios=[0.6,0.8,1,1.2,1.4].map(f=>Math.min(10000,f*x[0])).map(mm=>[mm,predict(tree,[mm,x[1],x[2]]).value]);
 return {forecast,checks,mae,baseline,outside,scenarios,tree,cut,x};
}