import {setup,stats,esc,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';
setup('pf.buildflow.v1',sample,analyse,({rows,duration,chain,critical,baseline,util})=>{
 const blocked=rows.filter(r=>r.status==='Blocked').length;
 $('report').innerHTML='<h2>'+(rows.some(r=>r.status==='Failed')?'Pipeline failed':'Pipeline complete')+'</h2>'+
 stats([['Elapsed',duration+' min'],['Utilisation',Math.round(util*100)+'%'],['Blocked jobs',blocked]])+
 '<h3>Runner timeline</h3>'+rows.map(j=>'<strong>'+esc(j.id)+'</strong> · '+j.status+' · Runner '+j.runner+' · '+j.start+'–'+j.end+' min<div class="bar"><i style="margin-left:'+100*j.start/duration+'%;width:'+100*(j.end-j.start)/duration+'%;background:'+(j.status==='Failed'?'#b54126':'var(--accent)')+'"></i></div>').join('')+
 '<h3>Critical path without failures · '+critical+' min</h3><p>'+esc(chain.join(' → '))+'</p><h3>Capacity comparison without failures</h3><div class="scroll"><table><tr><th>Runners</th><th>Minutes</th><th>Speedup</th></tr>'+baseline.map((t,i)=>'<tr><td>'+(i+1)+'</td><td>'+t+'</td><td>'+(baseline[0]/t).toFixed(2)+'×</td></tr>').join('')+'</table></div><button id="export">Export schedule</button>';
 $('export').onclick=()=>download('pipeline.csv',[['Job','Start','End','Runner','Status'],...rows.map(r=>[r.id,r.start,r.end,r.runner,r.status])]);
});
