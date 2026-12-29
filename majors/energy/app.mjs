import {$,stats,setup,download} from '../shared.mjs';
import {analyse} from './engine.mjs';
const data=Array.from({length:42},(_,i)=>new Date(Date.UTC(2026,9,5+i)).toISOString().slice(0,10)+','+
  (i===23?260:[120,119,125,123,115,72,60][i%7]+(i*13)%9)).join('\n');
function display({rows,metrics,ahead,total,next,cost,saving,alerts}){
  const recent=rows.slice(-42),peak=Math.max(1,...recent.map(r=>r.kwh));
  $('report').innerHTML='<h2>Electricity use</h2>'+stats([['Recorded kWh',total],['Energy cost','₹'+cost],['Spike days',alerts.length]])+
    '<div class="chart" aria-label="Daily electricity use">'+recent.map(r=>'<i title="'+r.day+' · '+r.kwh+' kWh" class="'+(r.alert?'peak':'')+'" style="height:'+100*r.kwh/peak+'%"></i>').join('')+'</div>'+
    '<p class="note">'+recent[0].day+' – '+recent.at(-1).day+' · Orange bars mark spikes.</p>'+
    '<details><summary>Inspect '+alerts.length+' flagged days</summary>'+ (alerts.map(r=>'<p>'+r.day+' · '+r.kwh+' kWh · previous median '+r.baseline+'</p>').join('')||'No spikes detected.')+'</details>'+
    '<h2>Forecast comparison</h2><p class="note">Mean absolute error in kWh. The lowest validation error selects the model. The last week measures one-day-ahead performance.</p>'+
    '<div class="scroll"><table><tr><th>Method</th><th>Validation</th><th>Last week</th></tr>'+metrics.map(m=>'<tr><td>'+m.type+'</td><td>'+m.validation.toFixed(2)+'</td><td>'+m.test.toFixed(2)+'</td></tr>').join('')+'</table></div>'+
    '<h2>Next week · '+metrics[0].type+'</h2>'+stats([['Forecast kWh',next],['Potential saving','₹'+saving]])+
    '<details><summary>Daily projections</summary>'+ahead.map(r=>'<p>'+r.day+' · '+r.kwh+' kWh</p>').join('')+'</details>'+
    '<div class="row"><button id="export">Export readings and forecast</button><button id="print">Print report</button></div>';
  $('export').onclick=()=>download('electricity.csv',[['Date','kWh','Type','Prior median','Spike'],...rows.map(r=>[r.day,r.kwh,'Observed',r.baseline??'',r.alert??'']),...ahead.map(r=>[r.day,r.kwh,'Forecast','',''])]);
  $('print').onclick=()=>window.print();
}
setup('pf.energy.1',{data,rate:8,reduction:10,threshold:35},analyse,display);
