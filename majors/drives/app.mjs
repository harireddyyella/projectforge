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
 const deadline=api.dateAt(api.day(today)+14);
 let rows=api.add([],{role:'Sample · Cloud trainee',branches:'CSE,IT,ECE',min:7,deadline});
 rows=api.add(rows,{role:'Sample · Data analyst',branches:'CSE,IT',min:8.5,deadline});
 return {rows,p:api.profile('Demo','CSE',8)};
}
function render(){
 const {rows,p}=state;
 $('active').textContent=p.name+' · '+p.branch+' · '+p.gpa+' CGPA';
 const eligible=d=>!api.reasons(d,p,today).length;
 $('metrics').innerHTML=stats([['Drives',rows.length],['Eligible',rows.filter(eligible).length],['Applications',rows.filter(d=>api.current(d,p)).length]]);
 $('records').innerHTML=rows.filter(d=>!$('only').checked||eligible(d)).map(d=>{
  const old=api.current(d,p),why=api.reasons(d,p,today);
  const buttons=old?({Applied:['Shortlist','Reject','Withdraw'],Shortlisted:['Offer','Reject','Withdraw']}[old.status]||[]):why.length?[]:['Apply'];
  return card(d.role,d.allowed.join(', ')+' · Minimum '+d.min+' · Closes '+d.deadline,
   '<p>'+esc(old?old.status+' · applied '+old.date+' as '+old.branch+' / '+old.gpa:why.join(' · ')||'Eligible')+'</p>'+buttons.map(b=>button(d.id,b)).join(''));
 }).join('')||'No matching drives.';
}
function bind(){
 for(const k of ['name','branch','gpa'])$(k).value=state.p[k];
 $('deadline').value=api.dateAt(api.day(today)+14);
 $('only').onchange=render;
 submit('profile',v=>save({...state,p:api.profile(v.name,v.branch,v.gpa)},'Active profile changed.'));
 submit('form',v=>{$('only').checked=false;save({...state,rows:api.add(state.rows,v)},'Drive added.');$('role').value=''});
 actions((id,action)=>save({...state,rows:api.update(state.rows,id,state.p,today,action)},'Practice record updated.'));
}
function csv(){return [['Drive','Role','Allowed','Minimum','Deadline','Alias','Branch','CGPA','Date','Status'],...state.rows.flatMap(d=>(d.applications.length?d.applications:[{}]).map(a=>[d.id,d.role,d.allowed.join(', '),d.min,d.deadline,a.name||'',a.branch||'',a.gpa??'',a.date||'',a.status||'']))]}
const key='pf.drives.v1';
let snapshot;
run(()=>{
 if($('date'))$('date').value=today;
 snapshot=localStorage.getItem(key);
 state=snapshot?JSON.parse(snapshot):initial();
 bind();render();
 $('export').onclick=()=>download('drives.csv',csv());
});
