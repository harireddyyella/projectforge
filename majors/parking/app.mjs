import * as api from './engine.mjs';
import {$,esc,stats,download} from '../shared.mjs';
const now=new Date(),today=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
const option=x=>'<option>'+esc(x)+'</option>';
const button=(id,label)=>'<button data-id="'+id+'">'+label+'</button>';
const card=(title,info,actions)=>'<article class="entry"><strong>'+esc(title)+'</strong><p>'+esc(info)+'</p>'+actions+'</article>';
let state;
function run(fn){
 $('error').textContent='';$('notice').textContent='';
 try{fn()}catch(e){$('error').textContent=e.message}
}
function save(next,msg){
 if(localStorage.getItem(key)!==snapshot)throw Error('Records changed in another tab. Reload before continuing.');
 const encoded=JSON.stringify(next);
 localStorage.setItem(key,encoded);
 snapshot=encoded;state=next;render();$('notice').textContent=msg;
}
function submit(id,action){
 $(id).onsubmit=e=>{e.preventDefault();run(()=>action(Object.fromEntries(new FormData($(id)))))};
}
function actions(fn){
 $('records').onclick=e=>{if(e.target.dataset.id)run(()=>fn(+e.target.dataset.id,e.target.textContent))};
}
const initial=()=>api.book([],{date:today,start:'09:00',end:'10:00',bay:'A1',vehicle:'DEMO1'});
const slot=()=>({date:$('date').value,start:$('start').value,end:$('end').value});
function render(){
 const rows=state.filter(r=>r.date===$('date').value);
 $('records').innerHTML=rows.map(r=>card('#'+r.id+' · '+r.vehicle+' · '+r.bay,r.start+' – '+r.end,r.cancelled?'Cancelled':button(r.id,'Cancel'))).join('')||'No reservations this day.';
 $('metrics').innerHTML='';$('bay').innerHTML='';
 const {available,busy}=api.free(state,slot());
 $('metrics').innerHTML=stats([['Free bays',available.length],['Occupied',6-available.length],['Day bookings',rows.filter(r=>!r.cancelled).length]]);
 $('bay').innerHTML=available.map(option).join('');
 $('map').innerHTML=api.bays.map(b=>'<span class="'+(available.includes(b)?'free':'busy')+'">'+b+' · '+(available.includes(b)?'Free':'Busy')+'</span>').join('');
 $('submit').disabled=!available.length;
}
function bind(){
 for(const k of ['date','start','end'])$(k).onchange=()=>run(()=>{$('map').innerHTML='';render()});
 submit('form',v=>save(api.book(state,v),'Reservation saved.'));
 actions(id=>save(api.cancel(state,id),'Reservation cancelled.'));
}
function csv(){return [['ID','Vehicle','Bay','Date','Start','End','Status'],...state.map(r=>[r.id,r.vehicle,r.bay,r.date,r.start,r.end,r.cancelled?'Cancelled':'Booked'])]}
const key='pf.parking.v1';
let snapshot;
run(()=>{
 if($('date'))$('date').value=today;
 snapshot=localStorage.getItem(key);
 state=snapshot?JSON.parse(snapshot):initial();
 bind();render();
 $('export').onclick=()=>download('parking.csv',csv());
});
