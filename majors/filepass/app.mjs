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
$('seal').onclick=task(async()=>{
 const f=file('source',2000000),p=pass(true);
 const raw=await api.seal(api.pack(f.name,new Uint8Array(await f.arrayBuffer())),p);
 download('transfer.pf',raw);$('source').value='';
});
$('restore').onclick=task(async()=>{
 const f=file('package'),p=pass();
 const {name,data}=api.unpack(await api.open(await f.text(),p));
 download(name,data);
});
