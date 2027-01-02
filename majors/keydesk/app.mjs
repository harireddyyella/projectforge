import * as api from './engine.mjs';
import {$,esc} from '../shared.mjs';
let busy=false;
function task(fn){return async event=>{
 if(busy)return;
 busy=true;$('error').textContent='';$('notice').textContent='Working…';
 try{await fn(event);$('notice').textContent='Done.'}
 catch(err){$('notice').textContent='';$('error').textContent=err.message}
 finally{busy=false;$('pass').value='';$('confirm').value=''}
}}
function pass(create=false){
 const v=$('pass').value;
 api.check(!create||v===$('confirm').value,'Passphrases must match.');
 return v;
}
function file(id,max=5000000){
 const f=$(id).files[0];
 api.check(f&&f.size<max,'Select a file under '+max/1000000+' MB.');
 return f;
}
function download(name,data){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([data],{type:'application/octet-stream'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
function store(k,v){
 try{localStorage.setItem(k,v)}catch{throw Error('Browser storage unavailable or full. Export backups before clearing space.')}
}
const key='pf.keydesk.v1';
let rows=null,master=null,token=0,timer,snapshot;
function lock(){
 token++;clearTimeout(timer);rows=master=null;
 $('records').replaceChildren();$('inside').hidden=true;$('outside').hidden=false;
 for(const id of ['secret','user','site','confirm','pass','search'])$(id).value='';
 $('unlock').textContent=localStorage.getItem(key)===null?'Create vault':'Unlock vault';
}
function render(){
 const query=$('search').value.toLowerCase();
 $('records').innerHTML=rows.map((r,i)=>(r.site+' '+r.user).toLowerCase().includes(query)?
 '<article class="entry"><strong>'+esc(r.site)+'</strong><p>'+esc(r.user)+'</p><code></code><button data-i="'+i+'">Reveal</button><button data-i="'+i+'">Delete</button></article>':'').join('')||'No matches.';
}
async function update(next){
 const t=token,raw=await api.seal(next,master);
 api.check(t===token&&snapshot===localStorage.getItem(key),'Vault locked or changed. Reopen it.');
 store(key,raw);snapshot=raw;rows=next;render();
}
$('unlock').onclick=task(async()=>{
 const t=token,raw=localStorage.getItem(key),p=pass(raw===null);
 const data=raw===null?[]:api.valid(await api.open(raw,p));
 const encoded=raw??await api.seal(data,p);
 api.check(t===token&&raw===localStorage.getItem(key),'Vault changed. Try again.');
 if(raw===null)store(key,encoded);
 snapshot=encoded;master=p;rows=data;
 $('inside').hidden=false;$('outside').hidden=true;render();
 timer=setTimeout(lock,120000);
});
$('generate').onclick=()=>{$('secret').value=api.password()};
$('search').oninput=render;
$('add').onclick=task(async()=>{
 const next=api.add(rows,{site:$('site').value.trim(),user:$('user').value.trim(),secret:$('secret').value});
 await update(next);for(const k of ['site','user','secret'])$(k).value='';
});
$('records').onclick=task(async e=>{
 const i=e.target.dataset.i;if(i===undefined)return;
 if(e.target.textContent==='Delete'){
  if(confirm('Delete this account?'))await update(rows.filter((r,j)=>j!==+i));
 }else{
  const code=e.target.parentNode.querySelector('code');
  code.textContent=code.textContent?'':rows[i].secret;
  e.target.textContent=code.textContent?'Hide':'Reveal';
 }
});
$('backup').onclick=task(()=>{const raw=localStorage.getItem(key);api.check(raw,'No saved vault.');download('vault.pf',raw)});
$('restore').onclick=task(async()=>{
 const f=file('package'),p=pass(),raw=await f.text();
 api.valid(await api.open(raw,p));
 api.check(localStorage.getItem(key)===null,'Restore in a fresh profile to preserve your existing vault.');
 store(key,raw);lock();
});
$('lock').onclick=lock;
window.addEventListener('storage',lock);window.addEventListener('pagehide',lock);lock();
