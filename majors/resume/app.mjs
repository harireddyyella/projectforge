import {setup,stats,esc,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';
setup('pf.resume.v1',sample,analyse,results=>{
 $('report').innerHTML=results.map((r,i)=>'<h2>'+(i?'Revision · change '+(r.score-results[0].score):'Original')+'</h2>'+
 stats([['Practice ATS score',r.score+'/100'],['Text similarity',Math.round(r.similarity*100)+'%'],['Section cues',r.sections+'/3']])+
 '<div class="bar"><i style="width:'+r.score+'%"></i></div><h3>Missing skills</h3><p>'+esc(r.missing.join(', ')||'All requested skills appear')+'</p><p>'+(r.measured?'Quantified action lines · '+r.measured:'Add a measurable project result if you have one.')+'</p>'+
 '<details open><summary>Evidence by skill</summary>'+r.evidence.map(([k,v])=>'<div class="entry"><strong>'+esc(k)+'</strong><p>'+esc(v||'No evidence found')+'</p></div>').join('')+'</details>').join('')+
 '<p class="note">Weights · 60 skill coverage, 25 TF-IDF cosine similarity, 9 section cues, 6 quantified action. This practice rubric cannot predict employer decisions.</p><button id="export">Export comparison</button><button id="clear">Clear saved résumé</button>';
 $('export').onclick=()=>download('resume.csv',[['Version','Score','Skill','Evidence'],...results.flatMap((r,i)=>r.evidence.map(([k,v])=>[i?'Revision':'Original',r.score,k,v]))]);
 $('clear').onclick=()=>{try{localStorage.removeItem('pf.resume.v1');$('inputs').reset();$('report').replaceChildren();$('notice').textContent='Cleared saved text.'}catch{$('error').textContent='Browser storage unavailable.'}};
});
