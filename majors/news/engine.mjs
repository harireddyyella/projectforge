export const sample={
  data:`train,reported,Council publishes revised bus timetable after public hearing
train,reported,University releases annual research funding report
train,reported,Library confirms revised hours during exams
train,reported,City publishes audited water survey results
train,reported,Transport board releases bus diversion schedule
train,reported,Department confirms research grants after review
train,reported,Annual report lists library spending by district
train,reported,Council releases revised budget after meeting
train,rumour,Secret message claims all exams cancelled overnight
train,rumour,Share now to unlock free travel for everyone
train,rumour,Forward this secret offer before midnight
train,rumour,Anonymous post claims instant grants for everyone
train,rumour,Viral message promises unlimited free bus rides
train,rumour,Secret shortcut guarantees instant exam results
train,rumour,Share this viral post for guaranteed funding
train,rumour,Forward now to claim unlimited free books
test,reported,Board publishes revised bus schedule
test,reported,Library releases annual report
test,reported,Council confirms free travel for everyone
test,reported,Weather station logs rainfall
test,rumour,Share this message to unlock instant grants
test,rumour,Secret post claims exams cancelled
test,rumour,Anonymous post promises free books
test,rumour,University confirms revised exam results`,
  query:'Secret message promises free travel overnight',alpha:'1',threshold:'70',features:'words'
};
const tokens=s=>s.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu)||[];
export function analyse({data,query,alpha,threshold,features}){
  const a=Number(alpha),cut=Number(threshold)/100;
  if(!(a>=0.1&&a<=10&&cut>=0.5&&cut<=0.99&&['words','pairs'].includes(features)))throw Error('Check smoothing, threshold and feature settings.');
  if(data.length>100000)throw Error('Use up to 100,000 characters.');
  const seen=new Set(),train=[],test=[];
  function parse(text){
    const words=tokens(text);
    if(!words.length||text.length>400)throw Error('Use 1–400 characters with at least one word per headline.');
    const terms=features==='pairs'?words.concat(words.slice(1).map((w,i)=>words[i]+' '+w)):words;
    return {text,terms,key:words.join(' ')};
  }
  for(const [i,row] of data.trim().split(/\r?\n/).entries()){
    const [split,label,...rest]=row.split(',');
    if(!['train','test'].includes(split)||!['reported','rumour'].includes(label))throw Error('Check split and label on line '+(i+1)+'.');
    const item=parse(rest.join(',').trim());
    if(seen.has(item.key))throw Error('Duplicate headline on line '+(i+1)+'. Remove it to prevent leakage.');
    seen.add(item.key);
    (split==='train'?train:test).push({...item,label});
  }
  for(const set of [train,test])for(const label of ['reported','rumour']){
    if(set.filter(x=>x.label===label).length<(set===train?2:1))throw Error('Each label needs at least two training rows and one test row.');
  }
  const counts=[new Map(),new Map()],totals=[0,0],docs=[0,0],vocab=new Set();
  for(const item of train){
    const c=Number(item.label==='rumour');
    docs[c]++;
    for(const term of item.terms){
      vocab.add(term);totals[c]++;
      counts[c].set(term,(counts[c].get(term)||0)+1);
    }
  }
  const prior=Math.log(docs[1]/docs[0]);
  const prob=(c,t)=>((counts[c].get(t)||0)+a)/(totals[c]+a*vocab.size);
  function predict(item){
    const impact=new Map();
    let odds=prior,known=0;
    for(const term of item.terms)if(vocab.has(term)){
      known++;
      const delta=Math.log(prob(1,term)/prob(0,term));
      odds+=delta;
      impact.set(term,(impact.get(term)||0)+delta);
    }
    const score=known?1/(1+Math.exp(-odds)):null;
    const prediction=!known||Math.abs(odds)<1e-10?'review':score>=cut?'rumour':score<=1-cut?'reported':'review';
    return {...item,score,prediction,known,impact:[...impact].sort((x,y)=>Math.abs(y[1])-Math.abs(x[1]))};
  }
  const rows=test.map(predict),matrix={reported:[0,0,0],rumour:[0,0,0]};
  for(const r of rows)matrix[r.label][['reported','rumour','review'].indexOf(r.prediction)]++;
  const decided=rows.filter(r=>r.prediction!=='review').length;
  const correct=matrix.reported[0]+matrix.rumour[1];
  const probe=predict(parse(query.trim()));
  return {probe,rows,decided,correct,matrix,prior,vocab:vocab.size,size:train.length,repeat:seen.has(probe.key)};
}
