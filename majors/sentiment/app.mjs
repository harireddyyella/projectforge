import {$,esc,stats,download} from '../shared.mjs';
import {run,stop,summarize} from '../ai.mjs';
const key='pf.reviews.v1';
const sample='POSITIVE\tI loved the hands-on robotics workshop.\nNEGATIVE\tThe lab software crashed repeatedly and the instructions were confusing.\nPOSITIVE\tThe instructor made difficult ideas clear.\nNEGATIVE\tThe course was boring and disappointing.';
let rows=[];
$('lines').value=sample;
function summary(){
  const s=summarize(rows);
  $('summary').innerHTML=stats([['Positive',s.positive],['Negative',s.negative],['Below 80%',s.low]])+
   '<p>'+(s.n?'Accuracy on '+s.n+' labelled reviews · '+(100*s.accuracy).toFixed(1)+'%':'Add reference labels to measure accuracy.')+'</p>'+
   (s.n?'<table><tr><th>Actual ↓ / Model →</th><th>Positive</th><th>Negative</th></tr><tr><th>Positive</th><td>'+s.tp+'</td><td>'+s.fn+'</td></tr><tr><th>Negative</th><td>'+s.fp+'</td><td>'+s.tn+'</td></tr></table>':'');
}
function render(){
  if(!rows.length)return;
  summary();
  $('save').disabled=$('export').disabled=false;
  $('output').innerHTML=rows.map((r,i)=>{
    if(![true,r.label==='POSITIVE',r.label==='NEGATIVE',r.score<.8,r.truth&&r.label!==r.truth][$('filter').selectedIndex])return '';
    return '<div class="entry"><p>'+esc(r.text)+'</p><div class="row"><b class="tag">'+esc(r.label)+' · '+(100*r.score).toFixed(1)+'%</b><label>Reference label<select data-row="'+i+'">'+['','POSITIVE','NEGATIVE'].map(v=>'<option value="'+v+'" '+(r.truth===v?'selected':'')+'>'+(v||'Unlabelled')+'</option>').join('')+'</select></label></div></div>';
  }).join('')||'<p>No matches for this filter.</p>';
}
function reset(){
  rows=[];$('save').disabled=$('export').disabled=true;
  $('summary').textContent=$('error').textContent=$('status').textContent='';
  $('output').textContent='Run analysis to see updated results.';$('filter').selectedIndex=0;
}
$('output').onchange=e=>{rows[+e.target.dataset.row].truth=e.target.value;render();$('status').textContent='Reference updated. Save to keep changes.'};
$('filter').onchange=render;
$('sample').onclick=()=>{reset();$('lines').value=sample};
$('lines').oninput=reset;
$('file').onchange=async e=>{
  const f=e.target.files[0];if(!f)return;
  if(f.size>100000){$('error').textContent='Select a smaller file.';return}
  reset();$('lines').value=await f.text();e.target.value='';
};
$('export').onclick=()=>download('sentiment.csv',[['Review','Prediction','Score','Reference'],...rows.map(r=>[r.text,r.label,r.score,r.truth])]);
try{$('restore').disabled=!localStorage.getItem(key)}catch{}
$('save').onclick=()=>{
  try{localStorage.setItem(key,JSON.stringify(rows));$('restore').disabled=false;$('status').textContent='Saved this batch in your browser.'}
  catch{$('error').textContent='Storage unavailable. Export the CSV instead.'}
};
$('restore').onclick=()=>{
  try{reset();rows=JSON.parse(localStorage.getItem(key));$('lines').value=rows.map(r=>(r.truth?r.truth+'\t':'')+r.text).join('\n');render();$('status').textContent='Restored saved predictions.'}
  catch{$('error').textContent='Saved batch unavailable.'}
};
$('cancel').onclick=stop;
$('analyse').onclick=async()=>{
  reset();
  const queries=$('lines').value.split(/\r?\n/).filter(s=>s.trim()).map(s=>{
    const m=s.match(/^(POSITIVE|NEGATIVE)\t/i);
    return {text:s.slice(m?.[0].length||0).trim(),truth:m?.[1].toUpperCase()||''};
  });
  if(!queries.length||queries.length>50||queries.some(r=>!r.text||r.text.length>500)){
    $('error').textContent='Use 1–50 nonempty reviews, each up to 500 characters.';return;
  }
  const controls=['lines','sample','file','analyse','restore'];
  const restore=$('restore').disabled;
  controls.forEach(k=>$(k).disabled=true);$('cancel').hidden=false;
  try{
    const result=await run({lines:queries.map(q=>q.text)},v=>$('status').textContent=v);
    rows=queries.map((q,i)=>({...q,...result[i]}));render();$('status').textContent='Analysed '+rows.length+' reviews.';
  }catch(e){$('error').textContent='Analysis unavailable. Check your connection and retry. '+e.message;$('status').textContent=''}
  finally{controls.forEach(k=>$(k).disabled=false);$('restore').disabled=restore;$('cancel').hidden=true}
};
