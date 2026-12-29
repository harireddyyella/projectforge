const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;
const names=['Vibration','Temperature','Current'];
const kinds=['Normal','Imbalance','Overload'];
function features(row){
  if(row.length!==3||row.some(v=>!/^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(v)||Math.abs(+v)>100000)||+row[0]<0||+row[2]<0)throw Error('Enter three valid readings. Vibration and current cannot be negative.');
  return row.map(Number);
}
export function train({data,query,k}){
  const lines=data.trim().split(/\r?\n/);
  if(lines.length>600)throw Error('Limit the dataset to 600 observations.');
  const rows=lines.map((line,i)=>{
    const [machine,split,label,...values]=line.split(',').map(x=>x.trim());
    if(!/^[A-Za-z0-9_]{1,25}$/.test(machine)||!['train','test'].includes(split)||!kinds.includes(label))throw Error('Check machine ID, split and label on row '+(i+1)+'.');
    return {machine,split,label,x:features(values)};
  });
  const training=rows.filter(r=>r.split==='train'),test=rows.filter(r=>r.split==='test');
  const ids=new Set(training.map(r=>r.machine));
  if(test.some(r=>ids.has(r.machine)))throw Error('Data leakage. Keep each machine in one split only.');
  if(kinds.some(c=>![training,test].every(set=>set.some(r=>r.label===c))))throw Error('Include all three classes in both train and test data.');
  k=Number(k);
  if(!Number.isInteger(k)||k<1||k>training.length||k>25)throw Error('Choose 1 to 25 neighbours and supply at least that many training rows.');
  const scale=names.map((name,i)=>{
    const values=training.map(r=>r.x[i]);
    const centre=mean(values),std=Math.sqrt(mean(values.map(x=>(x-centre)**2)));
    return {name,centre,std};
  });
  function predict(x){
    const nearest=training.map(r=>({...r,distance:Math.hypot(...scale.map(({std},i)=>std?(x[i]-r.x[i])/std:0))}))
      .sort((a,b)=>a.distance-b.distance).slice(0,k);
    const votes=new Map();
    for(const r of nearest)votes.set(r.label,(votes.get(r.label)||0)+1);
    const [label,count]=[...votes].sort((a,b)=>b[1]-a[1])[0];
    return {label,count,nearest};
  }
  const evaluated=test.map(r=>({...r,prediction:predict(r.x).label}));
  const matrix=kinds.map(actual=>kinds.map(pred=>evaluated.filter(r=>r.label===actual&&r.prediction===pred).length));
  const majority=[...kinds].sort((a,b)=>training.filter(r=>r.label===b).length-training.filter(r=>r.label===a).length)[0];
  const f1=mean(matrix.map((row,i)=>2*row[i]/(row.reduce((a,b)=>a+b)+matrix.reduce((sum,r)=>sum+r[i],0))));
  const x=features(query.split(',').map(v=>v.trim()));
  return {training:training.length,kinds,k,scale,evaluated,matrix,f1,baseline:test.filter(r=>r.label===majority).length/test.length,
    accuracy:evaluated.filter(r=>r.label===r.prediction).length/test.length,
    outside:scale.filter((_,i)=>training.every(r=>r.x[i]>x[i])||training.every(r=>r.x[i]<x[i])).map(r=>r.name),
    result:predict(x)};
}
export const sample={k:3,query:'4.7,58,5.6',data:[
  'M1,train,Normal,1.1,46,4.1','M1,train,Normal,1.6,49,4.3','M2,train,Normal,1.3,48,4.4','M3,train,Normal,2,51,5',
  'M2,train,Imbalance,4.7,57,5.1','M3,train,Imbalance,5.1,61,5.7','M1,train,Imbalance,4.4,56,5.5',
  'M3,train,Overload,2.6,76,9.2','M2,train,Overload,3.3,81,10','M1,train,Overload,2.9,74,9.6',
  'M4,test,Normal,1.2,48,4.5','M4,test,Imbalance,5,59,5.4','M4,test,Overload,3.1,73,9.5',
  'M5,test,Normal,2.2,54,5.2','M5,test,Imbalance,3.1,50,4.2','M5,test,Overload,2.9,79,9.2'
].join('\n')};
