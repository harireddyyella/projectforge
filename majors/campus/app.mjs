import {setup,stats,esc,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';
setup('pf.campus.v1',sample,analyse,({hits,rows,total})=>{
 const header=['Question','Expected','Found','Result'];
 $('report').innerHTML='<span class="tag">Handbook answer</span><h2 style="margin-top:14px">'+esc(hits[0]?.answer||'No matching entry. Try another phrase.')+'</h2>'+
 stats([['FAQs',total],['Candidates',hits.length],['Checks passed',rows.filter(r=>r[3]==='Pass').length+' / '+rows.length]])+
 '<h3>Top sources</h3>'+hits.slice(0,4).map(d=>'<details><summary>'+esc(d.id)+' · '+d.score.toFixed(2)+' · '+esc(d.matched.join(', '))+'</summary>'+esc(d.answer)+'</details>').join('')+
 '<p class="note">Scores indicate relative relevance. Expand a source to read its full answer.</p><h3>Retrieval checks</h3><div class="scroll"><table><tr>'+header.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</table></div><button id="export">Export evaluation</button>';
 $('export').onclick=()=>download('faq-results.csv',[header,...rows]);
});
