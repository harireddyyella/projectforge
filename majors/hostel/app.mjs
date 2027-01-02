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
const initial=()=>api.report({rows:[],rooms:['A101','B202']},{room:'A101',priority:'Normal',issue:'Loose cupboard hinge'});
function render(){
 const old=$('room').value;
 $('room').innerHTML=state.rooms.map(option).join('');
 if(state.rooms.includes(old))$('room').value=old;
 $('metrics').innerHTML=stats([['Rooms',state.rooms.length],['Active',state.rows.filter(t=>t.status!=='Resolved').length],['Resolved',state.rows.filter(t=>t.status==='Resolved').length]]);
 const rows=state.rows.filter(t=>(!$('filter').value||t.status===$('filter').value)&&(!$('priorityFilter').value||t.priority===$('priorityFilter').value)&&t.room.includes($('search').value.trim().toUpperCase()));
 rows.sort((a,b)=>api.priorities.indexOf(a.priority)-api.priorities.indexOf(b.priority)||b.id-a.id);
 $('records').innerHTML=rows.map(t=>card('#'+t.id+' · '+t.room+' · '+t.status,t.priority+' · '+t.issue,
 (t.status==='Open'?'<label>Assign to<input id="owner'+t.id+'" maxlength="30" placeholder="Maintenance team"></label>':'<p>'+esc(t.owner)+'</p>')+
 button(t.id,{Open:'Assign',Assigned:'Resolve',Resolved:'Reopen'}[t.status])+
 '<details><summary>History</summary>'+t.history.map(h=>'<p>'+esc(h)+'</p>').join('')+'</details>')).join('')||'No matching tickets.';
}
function bind(){
 submit('register',v=>{save(api.register(state,v.code),'Room registered.');$('room').value=v.code.trim().toUpperCase();$('code').value=''});
 submit('form',v=>{save(api.report(state,v),'Ticket filed.');$('issue').value='';for(const k of ['filter','priorityFilter','search'])$(k).value='';render()});
 for(const k of ['filter','priorityFilter','search'])$(k).oninput=render;
 actions(id=>save(api.advance(state,id,$('owner'+id)?.value),'Ticket updated.'));
}
function csv(){return [['ID','Room','Priority','Issue','Status','Team','History'],...state.rows.map(t=>[t.id,t.room,t.priority,t.issue,t.status,t.owner||'',t.history.join(' | ')])]}
const key='pf.hostel.v1';
let snapshot;
run(()=>{
 if($('date'))$('date').value=today;
 snapshot=localStorage.getItem(key);
 state=snapshot?JSON.parse(snapshot):initial();
 bind();render();
 $('export').onclick=()=>download('hostel.csv',csv());
});
