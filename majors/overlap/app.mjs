import {setup,stats,esc,$,download} from '../shared.mjs';
import {sample,analyse,ranges} from './engine.mjs';
const pct=n=>(100*n).toFixed(1)+'%';
setup('pf.overlap.v1',sample,analyse,r=>{
 const {matches,combined,tokens,data,k}=r;
 $('report').innerHTML='<h2>Phrase length · '+k+' words</h2>'+stats([['Draft coverage',pct(combined.size/tokens.length)],['Matched words',combined.size+' / '+tokens.length],['Sources with matches',matches.filter(m=>m.common).length]])+
 '<label>Highlight by source<select id="focus"><option value="all">All sources</option>'+matches.map((m,i)=>'<option value="'+i+'">'+esc(m.title)+' · '+pct(m.hits.size/tokens.length)+'</option>').join('')+'</select></label><div id="passage" style="white-space:pre-wrap;max-height:320px;overflow:auto"></div><div id="evidence"></div>'+
 '<p class="note">Coverage counts each draft word once. Jaccard compares distinct phrases. Common language and quotations can match. Review citations before drawing conclusions.</p><button id="export">Export matched passages</button><button id="wipe">Clear saved documents</button>';
 function show(){
  const source=matches[$('focus').value],hits=source?.hits||combined;
  let pos=0,html='';
  for(const s of ranges(r,hits)){html+=esc(data.slice(pos,s.start))+'<mark>'+esc(s.text)+'</mark>';pos=s.end}
  $('passage').innerHTML=html+esc(data.slice(pos));
  $('evidence').innerHTML=(source?[source]:matches).map(m=>'<details><summary>'+esc(m.title)+' · '+m.common+' shared phrases · Jaccard '+pct(m.similarity)+'</summary>'+
  (m.examples.map(([a,b,s])=>'<p>Draft word '+a+' · Source word '+b+'<br><strong>'+esc(s)+'</strong></p>').join('')||'<p>No matching phrases.</p>')+'<p>'+esc(m.text)+'</p></details>').join('');
 }
 show();$('focus').onchange=show;
 $('export').onclick=()=>download('matched-passages.csv',[['Source','Coverage','Jaccard','Draft start word','End word','Passage'],...matches.flatMap(m=>{
 const spans=ranges(r,m.hits);
 return (spans.length?spans:[{first:'',last:'',text:''}]).map(s=>[m.title,pct(m.hits.size/tokens.length),pct(m.similarity),s.first,s.last,s.text]);
 })]);
 $('wipe').onclick=()=>{try{localStorage.removeItem('pf.overlap.v1');$('inputs').reset();$('report').replaceChildren();$('notice').textContent='Saved documents cleared.'}catch{$('error').textContent='Storage unavailable.'}};
});
