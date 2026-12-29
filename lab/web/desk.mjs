import {categories,teams,priorities,flow,change} from './model.mjs';
const $=id=>document.getElementById(id);
const server=document.documentElement.dataset.store==='server';
const key='pf.desk.1';
let tickets=[],status='',busy=false;
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const options=list=>list.map(v=>'<option>'+v+'</option>').join('');
const time=at=>new Date(at).toLocaleString();
const modal=$('modal');
if(server)$('home').remove();
$('mode').textContent=server?'Local Python server · SQLite database':'Practice mode · Tickets saved in this browser';
$('category').insertAdjacentHTML('beforeend',options(categories));
async function store(request){
  if(server){
    const res=await fetch('/api/tickets',request?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(request)}:{});
    const result=await res.json();
    if(!res.ok)throw Error(result.error);
    return result;
  }
  const update=()=>{
    const rows=JSON.parse(localStorage.getItem(key)||'[]');
    if(!request)return rows;
    const next=change(rows,request);
    localStorage.setItem(key,JSON.stringify(next));
    return next;
  };
  return navigator.locks?navigator.locks.request(key,update):update();
}
function render(){
  $('stats').innerHTML=['',...Object.keys(flow)].map(s=>'<button data-status="'+s+'" aria-pressed="'+(s===status)+'">'+(s||'All tickets')+'<b>'+tickets.filter(t=>!s||t.status===s).length+'</b></button>').join('');
  const q=$('query').value.trim().toLowerCase(),c=$('category').value;
  const visible=tickets.filter(t=>(!status||t.status===status)&&(!c||t.category===c)&&
    [t.title,t.team,'#'+t.id,t.details].join(' ').toLowerCase().includes(q));
  $('list').innerHTML=visible.map(t=>'<button class="row" data-id="'+t.id+'"><div><b>#'+t.id+' · '+escape(t.title)+'</b><small>'+escape(t.category)+' · '+escape(t.priority)+' priority · '+escape(t.team||'Unassigned')+'</small></div><span class="pill s'+Object.keys(flow).indexOf(t.status)+'">'+escape(t.status)+'</span> →</button>').join('')
    ||'<div class="empty"><h2>'+(tickets.length?'No matching tickets':'Report your first issue')+'</h2><p>'+(tickets.length?'Change a filter to see other tickets.':'Try reporting a broken projector in a classroom.')+'</p><button id="empty">'+(tickets.length?'Clear filters':'Create a ticket')+'</button></div>';
}
function clear(){status='';$('query').value='';$('category').value='';render()}
async function refresh(){
  if(busy)return;
  try{tickets=await store();$('error').textContent='';render()}catch(e){$('error').textContent='Cannot load tickets. '+e.message}
}
function show(title,content){
  $('body').innerHTML='<h2 id="title">'+escape(title)+'</h2>'+content+'<p id="warning" role="alert"></p>';
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
function form(title,content,meta){
  show(title,'<form id="ticket">'+content+'</form>');
  $('ticket').onsubmit=async ev=>{
    ev.preventDefault();
    if(busy)return;
    busy=true;
    const f=ev.currentTarget,save=f.querySelector('button');
    save.disabled=true;
    try{
      tickets=await store({...meta,...Object.fromEntries(new FormData(f))});
      clear();$('error').textContent='';
      detail(meta.id||tickets[0].id);
    }catch(e){$('warning').textContent=e.message}
    finally{busy=false;save.disabled=false}
  };
}
function create(){
  form('New ticket','<label>Issue title<input required name="title" maxlength="90" placeholder="Projector in C-204 is offline"></label><label>Category<select name="category">'+options(categories)+'</select></label><label>Priority<select name="priority">'+options(['Normal','High','Low'])+'</select></label><label>Details<textarea rows="4" required name="details" maxlength="600" placeholder="What happened? Where?"></textarea></label><button class="primary">Submit ticket</button>',{action:'create'});
}
function detail(id){
  const t=tickets.find(t=>t.id===id);
  if(!t)return;
  const [action,,label]=flow[t.status];
  const history=t.events.map(e=>'<li>'+escape(e.message)+'<small>'+escape(time(e.at))+'</small></li>').join('');
  const field=action==='assign'?'<label>Support team<select name="team">'+options(teams)+'</select></label>':
    '<label>'+(action==='resolve'?'Resolution notes':'Reason for reopening')+'<textarea required name="note" maxlength="300" rows="2"></textarea></label>';
  form('#'+id+' · '+t.title,'<p>'+escape(t.status)+' · '+escape(t.category)+' · '+escape(t.priority)+' priority</p><p class="issue">'+escape(t.details)+'</p><h3>Activity</h3><ol>'+history+'</ol>'+field+'<button class="primary">'+label+'</button>',{id,version:t.version,action});
}
$('new').onclick=create;
$('close').onclick=()=>modal.close();
$('refresh').onclick=refresh;
$('category').onchange=$('query').oninput=render;
$('stats').onclick=e=>{const b=e.target.closest('button');if(b){status=b.dataset.status;render()}};
$('list').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='empty')tickets.length?clear():create();else detail(Number(b.dataset.id))};
$('guide').onclick=()=>{
  const steps=['Submit a ticket for a broken projector.','Assign it to Facilities or IT support.','Add a resolution note and resolve it.','Reopen it with a reason. Check the activity log.'];
  const done=Math.max(0,...tickets.map(t=>t.events.length));
  show('Practice the full workflow','<p>Follow one ticket from start to finish. Switch between the student and staff tasks in the same workspace.</p><ol>'+steps.map((s,i)=>'<li>'+(done>i?'✓ ':'')+s+'</li>').join('')+'</ol><p>'+Math.min(done,4)+' / 4 actions complete</p>'+(server?'':'<a href="../../#lab">Open the build guide and source code →</a>'));
};
$('export').onclick=()=>{
  const quote=v=>{let s=String(v);if(/^\s*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};
  const data=[['ID','Title','Category','Priority','Team','Status','Updated'],...tickets.map(t=>[t.id,t.title,t.category,t.priority,t.team,t.status,t.events.at(-1).at])];
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([data.map(row=>row.map(quote).join(',')).join('\r\n')],{type:'text/csv'}));
  a.download='campus-tickets.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
};
window.addEventListener('storage',e=>{if(e.key===key)refresh()});
refresh();
