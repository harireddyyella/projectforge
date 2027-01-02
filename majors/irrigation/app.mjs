
import {setup,stats,esc,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';
const fmt=x=>Number(x.toFixed(2));
setup('pf.irrigation.v1',sample,analyse,({rows,need,used,flow,tank,minutes,dry})=>{
 $('report').innerHTML='<h2>Pump plan · '+tank+' L available</h2>'+stats([['Scheduled',fmt(used)+' L'],['Runtime',fmt(used/flow)+' min'],['Unmet demand',fmt(need-used)+' L']])+
 '<p>Demand without rain · '+fmt(dry)+' L. Estimated demand after rain · '+fmt(need)+' L.</p>'+
 (need-used>1e-6?'<p class="alert">Capacity reached · '+(tank<=minutes*flow?'tank volume':'pump time')+' limits this run.</p>':'')+
 '<label>Simulate elapsed minutes<input id="elapsed" type="range" min="0" max="'+used/flow+'" step="any" value="'+used/flow+'"></label><p id="progress"></p><div id="zones"></div><button id="export">Export valve schedule</button>';
 function show(){
  const t=+$('elapsed').value;
  $('progress').textContent=fmt(t)+' min · '+fmt(Math.max(0,tank-t*flow))+' L remaining';
  $('zones').innerHTML=rows.map(z=>{
   const fraction=z.duration?Math.min(1,Math.max(0,(t-z.offset)/z.duration)):0;
   const value=z.before+(z.after-z.before)*fraction;
   return '<article class="entry"><strong>'+esc(z.name)+' · '+z.status+'</strong><p>'+fmt(z.given)+' L planned'+(z.duration?' · minute '+fmt(z.offset)+' to '+fmt(z.offset+z.duration):'')+'</p><div class="bar"><i style="width:'+value+'%"></i></div><small>Sensor '+z.moisture+'% · After rain '+fmt(z.before)+'% · Simulated '+fmt(value)+'%</small></article>';
  }).join('');
 }
 $('elapsed').oninput=show;show();
 $('export').onclick=()=>download('valves.csv',[['Zone','Start minute','Duration min','Requested L','Delivered L','After rain %','End %','Plan'],...rows.map(z=>[z.name,z.offset,z.duration,z.required,z.given,z.before,z.after,z.status])]);
});