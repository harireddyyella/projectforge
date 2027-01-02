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
const {primary,summary,controls,isCase,initial,itemLabels,actionLabels}=api;
function fields(labels,values,prefix){
 return labels.map((name,i)=>'<label>'+esc(name)+'<input required id="'+prefix+i+'" name="'+prefix+i+'" maxlength="120" type="'+(name==='Date'?'date':name==='Pickup deadline'?'datetime-local':'text')+'" value="'+esc(values[i])+'"></label>').join('');
}
const actionButton=(label,i,j=-1)=>'<button data-i="'+i+'" data-j="'+j+'">'+esc(label)+'</button>';
function render(){
 const all=state.items.flatMap(x=>x.events);
 $('metrics').innerHTML=stats([['Records',state.items.length],['Entries',all.length],['Actions',state.audit.length]]);
 const query=$('search').value.toLowerCase();
 $('receipts').innerHTML=state.receipts.map(r=>'<p>'+esc(r)+'</p>').join('');
 $('records').innerHTML=state.items.slice().reverse().filter(r=>JSON.stringify(r).toLowerCase().includes(query)).map(r=>{
  const details=r.fields.map((v,i)=>itemLabels[i]+' · '+v).slice(1).join(' / ');
  const canStart=!isCase||['Open','Reopened'].includes(summary(r));
  const events=r.events.map((e,j)=>{
   const labels=isCase&&j!==r.events.length-1?[]:controls[e.status]||[];
   return '<hr><strong>'+esc(e.who)+' · '+esc(e.status)+'</strong><p>'+esc(e.detail)+'</p>'+
    (labels.includes('Rate')?'<label>Stars (1–5)<input id="stars'+r.id+'x'+j+'" type="number" value="5" min="1" max="5"></label>':'')+
    labels.map(b=>actionButton(b,r.id,j)).join('');
  }).join('');
  return card('#'+r.id+' · '+r.fields[0],details,'<p><b>'+esc(summary(r))+'</b></p>'+(canStart?actionButton(primary,r.id):'')+events);
 }).join('')||'No records match this search.';
 $('history').innerHTML=state.audit.slice(0,30).map(r=>'<p>'+esc(r.join(' · '))+'</p>').join('')||'No changes yet.';
}
function bind(){
 $('fields').innerHTML=fields(itemLabels,api.defaults(api.samples[0]).map((v,i)=>i?v:''),'p');
 $('actor').innerHTML=fields(actionLabels,api.defaults(api.example),'a');
 $('search').oninput=render;
 submit('form',v=>{$('search').value='';save(api.post(state,Object.values(v)),'Record added.');$('p0').value=''});
 $('records').onclick=e=>{
  const {i,j}=e.target.dataset;if(!i)return;
  run(()=>{
   const action=e.target.textContent;
   const values=action==='Rate'?[$('stars'+i+'x'+j).value]:action===primary||isCase?actionLabels.map((_,k)=>$('a'+k).value):[];
   save(api.change(state,+i,values,action,+j),'Updated · '+action);
  });
 };
}
function csv(){return [['Record',...itemLabels,'Actor','Details','Status'],...state.items.flatMap(r=>(r.events.length?r.events:[{}]).map(e=>[r.id,...r.fields,e.who||'',e.detail||'',e.status||summary(r)])),[],['Receipts'],...state.receipts.map(r=>[r]),[],['Time','ID','Action','Alias'],...state.audit]}

const key='pf.servicehub.v1';
let snapshot;
run(()=>{
 if($('date'))$('date').value=today;
 snapshot=localStorage.getItem(key);
 state=snapshot?JSON.parse(snapshot):initial();
 bind();render();
 $('export').onclick=()=>download('servicehub.csv',csv());
});
