import {setup,stats,esc,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';
const pct=x=>x===null?'—':(100*x).toFixed(1)+'%';
function display({probe,rows,decided,correct,matrix,prior,vocab,size,repeat}){
  const results=[{...probe,label:'probe'},...rows];
  $('report').innerHTML=`
    <span class="tag">Multinomial Naive Bayes · ${size} training headlines · ${vocab} features</span>
    <h2>Model decision · ${probe.prediction}</h2>
    <p>${esc(probe.text)}</p>
    ${repeat?'<p class="alert">This headline occurs in the dataset. Try a new example.</p>':''}
    ${probe.known?`<strong>Rumour score · ${pct(probe.score)}</strong>
    <div class="bar"><i style="width:${probe.score*100}%"></i></div>
    <small>Model score only. A high score means similar wording to training rumours. It cannot determine whether an event happened.</small>
    <h3>What influenced the score?</h3>
    <p class="note">${probe.known} of ${probe.terms.length} features matched. The model starts at ${prior.toFixed(2)} log odds. Positive contributions favour rumour and negative contributions favour reported.</p>
    ${probe.impact.slice(0,6).map(([term,d])=>`<div class="row"><strong>${esc(term)}</strong> ${d>0?'+':''}${d.toFixed(2)}</div><div class="bar"><i style="background:${d>0?'#b34c25':'#087562'};width:${100*Math.abs(d)/(Math.abs(probe.impact[0][1])||1)}%"></i></div>`).join('')}`:
    '<p>No matching words in training. Review manually.</p>'}
    <h2>Held-out test · ${rows.length} headlines</h2>
    ${stats([['Coverage',pct(decided/rows.length)],['Accuracy on decisions',pct(decided?correct/decided:null)],['To review',rows.length-decided]])}
    <div class="scroll"><table><thead><tr><th>Actual ↓ / Model →</th><th>Reported</th><th>Rumour</th><th>Review</th></tr></thead>
    <tbody>${Object.entries(matrix).map(([key,row])=>'<tr><th>'+key+'</th>'+row.map(n=>'<td>'+n+'</td>').join('')+'</tr>').join('')}</tbody></table></div>
    <label>Inspect test headlines<select id="filter"><option value="all">All results</option><option value="wrong">Errors only</option><option value="review">Needs review</option></select></label>
    <div id="history"></div><button id="export">Export predictions</button><button id="print">Print report</button>`;
  function inspect(){
    const filter=$('filter').value;
    const list=rows.filter(r=>filter==='all'||(filter==='wrong'?r.prediction!=='review'&&r.prediction!==r.label:r.prediction==='review'));
    $('history').innerHTML=list.map(r=>`<div class="entry"><strong>${esc(r.text)}</strong><br>Label · ${r.label} → Model · ${r.prediction} <small>Rumour score · ${pct(r.score)}</small></div>`).join('')||'<p>No matching results.</p>';
  }
  inspect();$('filter').onchange=inspect;
  $('export').onclick=()=>download('newslens.csv',[['Headline','Reference','Decision','Rumour score','Matched features'],...results.map(r=>[r.text,r.label,r.prediction,r.score??'',r.known])]);
  $('print').onclick=()=>window.print();
}
setup('pf.news.v1',sample,analyse,display);
