export function run(data,update){
  return new Promise((resolve,reject)=>{
    const w=worker??=new Worker(new URL('./model.mjs',import.meta.url),{type:'module'});
    const finish=()=>{clearTimeout(timer);abort=null};
    abort=()=>{finish();w.terminate();worker=null;reject(Error('Stopped. You can try again.'))};
    const timer=setTimeout(()=>abort?.(),300000);
    w.onmessage=({data:r})=>{
      if(r.text){update(r.text);return}
      finish();
      if(r.error)reject(Error(r.error));else resolve(r.predictions);
    };
    w.onerror=e=>{finish();w.terminate();worker=null;reject(Error(e.message||'Model worker unavailable'))};
    w.postMessage(data);
  });
}
let worker,abort;
export const stop=()=>abort?.();
export function scores(rows){
  if(!Array.isArray(rows)||!rows.length||rows.some(r=>typeof r.label!=='string'||!Number.isFinite(r.score)||r.score<0||r.score>1))throw Error('Unexpected prediction format');
  return [...rows].sort((a,b)=>b.score-a.score);
}
export function classify(rows){
  const ranked=scores(rows);
  const margin=ranked[0].score-ranked[1].score;
  return {ranked,margin,uncertain:ranked[0].score<.5||margin<.15};
}
export function summarize(reviews){
  scores(reviews);
  if(reviews.some(r=>!['NEGATIVE','POSITIVE'].includes(r.label)))throw Error('Unexpected sentiment');
  const positive=reviews.filter(r=>r.label==='POSITIVE').length;
  const tested=reviews.filter(r=>r.truth);
  const tp=tested.filter(r=>r.truth==='POSITIVE'&&r.label===r.truth).length;
  const fp=tested.filter(r=>r.truth==='NEGATIVE'&&r.label!==r.truth).length;
  const fn=tested.filter(r=>r.truth==='POSITIVE'&&r.label!==r.truth).length;
  const tn=tested.length-tp-fp-fn;
  return {positive,negative:reviews.length-positive,low:reviews.filter(r=>r.score<.8).length,
    tp,fp,fn,tn,n:tested.length,accuracy:tested.length?(tp+tn)/tested.length:null};
}
