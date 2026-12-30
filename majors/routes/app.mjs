import {setup,stats,esc,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';
const time=t=>t===null?'No route':t+' min';
setup('pf.routes.v1',sample,analyse,({from,to,normal,current,risks,stops,blocked})=>{
 const path=r=>r.time===null?'No route':[from,...r.path.map(e=>e.target)].join(' → ');
 $('report').innerHTML='<span class="tag">Current route · '+blocked.size+' closures</span><h2 style="margin-top:12px">'+esc(path(current))+'</h2>'+
 stats([['Travel',time(current.time)],['Normal',time(normal.time)],['Stops reachable',stops.filter(r=>r[2]!==null).length+' / '+stops.length]])+
 '<p>All roads open · '+esc(path(normal))+'</p>'+
 (risks.length?'<h3>Route segments and backup paths</h3><p class="note">Open a segment to simulate one additional closure.</p>'+risks.map(e=>'<details><summary>'+esc(e.id+' · '+e.node+' → '+e.target)+' · '+time(e.cost)+'</summary><p>'+esc(path(e.alternative))+' · '+time(e.alternative.time)+'</p><button data-close="'+esc(e.id)+'">Close '+esc(e.id)+' and reroute</button></details>').join(''):'<p>Check the network or reopen roads to restore connectivity.</p>')+
 '<button id="reset">Reopen all roads</button><h3 style="margin-top:18px">Travel from '+esc(from)+'</h3><div class="scroll"><table><tr><th>Stop</th><th>Normal</th><th>Current</th></tr>'+stops.map(([n,a,b])=>'<tr><td>'+esc(n)+'</td><td>'+time(a)+'</td><td>'+time(b)+'</td></tr>').join('')+'</table></div><button id="export">Export disruption report</button>';
 function run(value){$('closed').value=value;$('inputs').requestSubmit()}
 $('reset').onclick=()=>run('');
 for(const btn of $('report').querySelectorAll('[data-close]'))btn.onclick=()=>run([...blocked,btn.dataset.close].join(' '));
 $('export').onclick=()=>download('disruption.csv',[['From',from,'To',to],['Closed',Array.from(blocked).join(' ')],['Current',path(current)],['Stop','Normal min','Current min'],...stops.map(r=>r.map(x=>x??'No route')),[],['Additional closure','Detour','Total min'],...risks.map(e=>[e.id,path(e.alternative),e.alternative.time??'No route'])]);
});
