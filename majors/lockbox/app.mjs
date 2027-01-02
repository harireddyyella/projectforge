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
const prefix='pf.lockbox.v1.';
function render(){
 const keys=Object.keys(localStorage).filter(k=>k.startsWith(prefix)).sort();
 $('records').innerHTML=keys.map(k=>'<article class="entry"><strong>'+esc(k.slice(prefix.length))+'</strong><p>'+Math.ceil(localStorage.getItem(k).length/1024)+' KB encrypted</p>'+['Retrieve','Backup','Delete'].map(a=>'<button data-key="'+esc(k)+'">'+a+'</button>').join('')+'</article>').join('')||'Locker is empty.';
}
function insert(raw){
 const label=$('alias').value.trim();
 api.check(label&&label.length<=40,'Enter a public label of 1–40 characters.');
 api.check(localStorage.getItem(prefix+label)===null,'Choose an unused label.');
 store(prefix+label,raw);$('alias').value='';render();
}
$('seal').onclick=task(async()=>{
 const f=file('source',1000000),p=pass(true);
 insert(await api.seal(api.pack(f.name,new Uint8Array(await f.arrayBuffer())),p));$('source').value='';
});
$('restore').onclick=task(async()=>{
 const f=file('package'),p=pass(),raw=await f.text();
 api.unpack(await api.open(raw,p));insert(raw);
});
$('records').onclick=task(async e=>{
 const k=e.target.dataset.key;if(!k)return;
 const raw=localStorage.getItem(k);
 if(e.target.textContent==='Backup')return download('locker.pf',raw);
 const {name,data}=api.unpack(await api.open(raw,pass()));
 if(e.target.textContent==='Retrieve')download(name,data);
 else if(confirm('Delete the encrypted file? Keep a backup first.')&&localStorage.getItem(k)===raw){localStorage.removeItem(k);render()}
});
render();window.addEventListener('storage',render);
