import {$,setup,stats,esc,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';
setup('pf.query.v1',sample,analyse,r=>{
 $('report').innerHTML='<h2>Generated SQL</h2><p>'+esc(r.explain)+'</p><pre>'+esc(r.sql)+'</pre>'+stats([['Input rows',r.total],['Matched',r.matched],['Output rows',r.result.length]])+
 '<h3>Result preview</h3><div class="scroll" style="max-height:340px"><table><tr>'+r.columns.map(c=>'<th>'+esc(c)+'</th>').join('')+'</tr>'+r.result.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v??'NULL')+'</td>').join('')+'</tr>').join('')+'</table></div>'+
 (r.result.length?'':'<p>No rows matched. Check capitalization in text filters.</p>')+
 '<button id="export">Download results CSV</button><button id="script">Save SQLite script</button><details><summary>Inferred schema</summary><pre>'+esc(r.schema)+'</pre></details><p class="note">The browser evaluates a structured query plan. The script includes your data and creates a temporary records table. Run it in a fresh SQLite session.</p>';
 $('export').onclick=()=>download('query-results.csv',[r.columns,...r.result.map(row=>row.map(x=>x??'NULL'))]);
 $('script').onclick=()=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([r.script,r.sql],{type:'text/plain'}));a.download='practice.sql';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
 };
});
$('examples').onchange=()=>{if($('examples').value){$('query').value=$('examples').value;$('inputs').requestSubmit();$('examples').value=''}};
