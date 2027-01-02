import {setup,stats,esc,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';

function table([heading,columns,rows]){
 const cells=(row,tag)=>'<tr>'+row.map(v=>'<'+tag+'>'+esc(v)+'</'+tag+'>').join('')+'</tr>';
 return '<h3>'+esc(heading)+'</h3>'+(rows.length?
 '<div class="scroll"><table><thead>'+cells(columns,'th')+'</thead><tbody>'+rows.map(r=>cells(r,'td')).join('')+'</tbody></table></div>':'<p>None</p>');
}
setup('pf.collection.v1',sample,analyse,result=>{
 const {title,stats:metrics,note,tables}=result;
 $('report').innerHTML='<h2>'+esc(title)+'</h2>'+stats(metrics)+'<p>'+esc(note)+'</p>'+tables.map(table).join('')+'<button id="export">Export results · CSV</button>';
 $('export').onclick=()=>download('collection.csv',[[title],...metrics,[note],...tables.flatMap(([name,cols,rows])=>[[],[name],cols,...rows])]);
});
