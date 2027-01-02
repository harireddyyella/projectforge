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
function initial(){
 let rows=api.add([],{mentor:'Asha · Demo',skills:'Docker, AWS, Linux',capacity:1});
 rows=api.add(rows,{mentor:'Ravi · Demo',skills:'Python, SQL, Analytics',capacity:2});
 return api.add(rows,{mentor:'Meera · Demo',skills:'React, JavaScript, CSS',capacity:1});
}
function render(){
 $('metrics').innerHTML=stats([['Mentors',state.length],['Free seats',state.reduce((n,m)=>n+api.seats(m),0)],['Pending',state.flatMap(m=>m.requests).filter(r=>r.status==='Pending').length]]);
 $('records').innerHTML=api.match(state,$('topics').value).map(m=>{
  const history=m.requests.map((r,i)=>{
   const labels={Pending:['Accept','Decline'],Accepted:['Complete']}[r.status]||[];
   return '<hr><strong>'+esc(r.student)+' · '+r.status+'</strong><p>'+esc(r.goal)+'</p>'+labels.map(b=>'<button data-id="'+m.id+'" data-index="'+i+'">'+b+'</button>').join('');
  }).join('');
  return card(m.mentor+' · '+m.score+'% match',m.skills.join(', ')+' · '+api.seats(m)+' seats free',
  '<p>Shared skills · '+esc(m.common.join(', ')||'None')+'</p>'+button(m.id,'Request')+history);
 }).join('');
}
function bind(){
 submit('form',v=>{api.tags($('topics').value);save(api.add(state,v),'Mentor added.');$('mentor').value=''});
 submit('search',()=>render());
 $('records').onclick=e=>{
  const {id,index}=e.target.dataset;
  if(id)run(()=>{
   api.tags($('topics').value);
   save(api.update(state,+id,$('student').value,$('goal').value,e.target.textContent,+index),'Directory updated.');
  });
 };
}
function csv(){return [['Mentor','Skills','Seats','Student','Goal','Status'],...state.flatMap(m=>(m.requests.length?m.requests:[{}]).map(r=>[m.mentor,m.skills.join(', '),m.capacity,r.student||'',r.goal||'',r.status||'']))]}
const key='pf.mentors.v1';
let snapshot;
run(()=>{
 if($('date'))$('date').value=today;
 snapshot=localStorage.getItem(key);
 state=snapshot?JSON.parse(snapshot):initial();
 bind();render();
 $('export').onclick=()=>download('mentors.csv',csv());
});
