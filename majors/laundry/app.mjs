import {$,esc,stats,download} from '../shared.mjs';
import {day,openDesk} from '../desk.mjs';
import {hours,machines,schedule,seed} from './engine.mjs';
const dates=()=>Array.from({length:7},(_,i)=>day(i+1));
$('date').innerHTML=dates().map(d=>'<option>'+d+'</option>').join('');
openDesk('laundry',()=>seed(day(1)),(s,a)=>schedule(s,a,dates()),render);
function render({records},save){
 const resident=()=>$('resident').value.trim().toUpperCase();
 function show(){
  const date=$('date').value;
  const daily=records.filter(r=>r.date===date&&r.status!=='Cancelled');
  const waiting=daily.filter(r=>r.status==='Waiting').length;
  const used=daily.length-waiting;
  $('metrics').innerHTML=stats([['Available',hours.length*machines.length-used],['Booked',used],['Waiting',waiting]]);
  $('slots').innerHTML=hours.map(hour=>'<div class="slot"><strong>'+hour+':00</strong>'+machines.map(machine=>{
   const matches=daily.filter(r=>r.hour===hour&&r.machine===machine);
   const busy=matches.length>0;
   return '<button data-hour="'+hour+'" data-machine="'+machine+'" data-expected="'+(busy?'Waiting':'Booked')+'" class="'+(busy?'busy':'')+'">'+machine+' · '+(busy?'Wait '+(matches.length-1):'Book')+'</button>';
  }).join('')+'</div>').join('');
  $('mine').innerHTML=records.filter(r=>r.resident===resident()).reverse().map(r=>{
   const rank=records.filter(t=>t.date===r.date&&t.machine===r.machine&&t.hour===r.hour&&t.status==='Waiting'&&t.ticket<=r.ticket).length;
   const past=r.date<day(1);
   return '<article class="entry"><strong>#'+r.ticket+' · '+r.status+(r.status==='Waiting'?' · Queue '+rank:'')+'</strong><p>'+esc(r.date)+' · '+r.hour+':00 · Machine '+esc(r.machine)+'</p>'+
   (past?'Closed':r.status==='Cancelled'?'':'<button data-ticket="'+r.ticket+'">Cancel ticket '+r.ticket+'</button>')+'</article>';
  }).join('')||'<p>No reservations for this code.</p>';
 }
 $('resident').oninput=show;$('date').onchange=show;
 $('slots').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const {machine,hour,expected}=b.dataset;
  save({kind:'reserve',resident:resident(),machine,hour:Number(hour),expected,date:$('date').value});
 };
 $('mine').onclick=e=>{
  const b=e.target.closest('button');if(b)save({kind:'cancel',ticket:Number(b.dataset.ticket),resident:resident()});
 };
 $('export').onclick=()=>download('laundry.csv',[['Ticket','Resident','Date','Start hour','Machine','Status'],...records.map(r=>[r.ticket,r.resident,r.date,r.hour,r.machine,r.status])]);
 show();
}
