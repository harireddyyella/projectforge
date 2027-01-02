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
const initial=()=>({goal:150,rows:api.record([],{date:today,activity:'Sample walk',duration:20,distance:1.5})});
let editing=0;
function render(){
 const w=api.week(state.rows,$('date').value);
 const prev=api.week(state.rows,api.dateAt(api.day(w.days[0])-7));
 $('goal').value=state.goal;
 $('metrics').innerHTML=stats([['This week',w.total+' min'],['Distance',Number(w.km.toFixed(2))+' km'],['Last week',prev.total+' min']]);
 $('map').innerHTML='<p>'+w.total+' / '+state.goal+' min · '+Math.round(100*w.total/state.goal)+'% of goal</p>'+w.days.map((d,i)=>'<div>'+d+' · '+w.totals[i]+' min<div class="bar"><i style="width:'+100*w.totals[i]/Math.max(1,...w.totals)+'%"></i></div></div>').join('');
 $('records').innerHTML=w.items.map(r=>card(r.activity+' · '+r.date,r.duration+' min · '+r.distance+' km',button(r.id,'Edit')+button(r.id,'Delete'))).join('')||'No activity in this week.';
}
function reset(){editing=0;$('submit').textContent='Log activity';$('stop').hidden=true;$('activity').value='';}
function bind(){
 $('date').onchange=()=>run(render);
 $('stop').onclick=reset;
 submit('target',v=>save({...state,goal:api.minutes(v.goal,10080)},'Goal updated.'));
 submit('form',v=>{save({...state,rows:api.record(state.rows,v,editing)},'Activity saved.');reset()});
 actions((id,label)=>{
  if(label==='Delete'){
   if(confirm('Delete this activity?')){save({...state,rows:state.rows.filter(r=>r.id!==id)},'Deleted.');if(id===editing)reset()}
  }else{
   editing=id;const r=state.rows.find(t=>t.id===id);
   for(const k of ['activity','date','duration','distance'])$(k).value=r[k];
   $('submit').textContent='Save changes';$('stop').hidden=false;$('activity').focus();
  }
 });
}
function csv(){return [['Date','Activity','Minutes','Distance km','Goal minutes'],...state.rows.map(r=>[r.date,r.activity,r.duration,r.distance,state.goal])]}
const key='pf.fitness.v1';
let snapshot;
run(()=>{
 if($('date'))$('date').value=today;
 snapshot=localStorage.getItem(key);
 state=snapshot?JSON.parse(snapshot):initial();
 bind();render();
 $('export').onclick=()=>download('fitness.csv',csv());
});
