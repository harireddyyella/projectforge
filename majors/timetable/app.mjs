import {$,esc,stats,setup,download} from '../shared.mjs';
import {solve} from './engine.mjs';
const sample={days:3,periods:3,rooms:'R101,45,2 6\nLab A,36,none\nHall,90,1',
 classes:'AI,Keerthi,CSE,42,1\nSignals,Ravi,ECE,32,1\nDBMS,Teja,CSE,42,any\nPython,Keerthi,ECE,32,any\nControl,Ravi,EEE,60,3\nNetworks,Teja,ECE,32,5\nMath,Asha,EEE,60,any\nIoT,Ravi,ECE,32,8\nCloud,Teja,CSE,42,9\nCircuits,Ravi,EEE,60,7\nStatistics,Asha,CSE,42,4'};
const weekdays=['Mon','Tue','Wed','Thu','Fri','Sat'];
function display({days,periods,baseline,visits,plan}){
  const groups=['group','teacher','room'].flatMap(key=>[...new Set(plan.map(r=>r[key]))].map(value=>({key,value})));
  $('report').innerHTML='<h2>Weekly schedule</h2>'+stats([['Meetings',plan.length],['Candidates tried',visits],['Seat use',Math.round(100*plan.reduce((n,r)=>n+r.size,0)/plan.reduce((n,r)=>n+r.size+r.spare,0))+'%']])+
   '<p>'+(baseline?'Greedy assignment succeeded.':'Backtracking found a solution after the greedy pass stalled.')+'</p>'+
   '<label>View by group, teacher or room<select id="view"><option value="">Everyone</option>'+groups.map(({key,value},i)=>'<option value="'+i+'">'+key+' · '+esc(value)+'</option>').join('')+'</select></label>'+
   '<div id="calendar" class="scroll"></div><div class="row"><button id="export">Export view CSV</button><button id="print">Print schedule</button></div>';
  function render(){
    const f=groups[$('view').value];
    const list=plan.filter(x=>!f||x[f.key]===f.value);
    const range=n=>Array.from({length:n},(_,i)=>i);
    $('calendar').innerHTML='<table><thead><tr><th>Period</th>'+weekdays.slice(0,days).map(d=>'<th>'+d+'</th>').join('')+'</tr></thead><tbody>'+
     range(periods).map(p=>'<tr><th>'+(p+1)+'</th>'+range(days).map(d=>{
       const slot=d*periods+p+1;
       return '<td><small>Slot '+slot+'</small>'+list.filter(x=>x.slot===slot).map(x=>'<span><b>'+esc(x.name)+'</b><small>'+esc(x.group)+' · '+esc(x.room)+'</small><small>'+esc(x.teacher)+'</small></span>').join('')+'</td>';
     }).join('')+'</tr>').join('')+'</tbody></table>';
    $('export').onclick=()=>download('timetable.csv',[['Day','Period','Course','Teacher','Group','Room','Students','Empty seats'],...list.map(x=>[weekdays[Math.floor((x.slot-1)/periods)],(x.slot-1)%periods+1,x.name,x.teacher,x.group,x.room,x.size,x.spare])]);
  }
  $('print').onclick=()=>window.print();$('view').onchange=render;render();
}
setup('pf.schedule.1',sample,solve,display);
