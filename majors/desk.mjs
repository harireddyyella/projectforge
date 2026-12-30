import {$} from './shared.mjs';
export function day(offset=0){
 const d=new Date();d.setDate(d.getDate()+offset);
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
export function openDesk(key,seed,reduce,render){
 const request=indexedDB.open('pf-'+key,1);
 const channel=typeof BroadcastChannel==='function'?new BroadcastChannel('pf-'+key):null;
 request.onupgradeneeded=()=>request.result.createObjectStore('desk');
 const error=message=>{$('error').textContent=message};
 request.onerror=()=>error('Cannot open browser storage. Enable site data and reload.');
 request.onsuccess=()=>{
  const db=request.result;
  function transact(action){
   error('');
   const tx=db.transaction('desk','readwrite'),store=tx.objectStore('desk'),read=store.get('current');
   let next,problem;
   read.onsuccess=()=>{
    try{
     const state=read.result??seed();
     next=action?reduce(state,action):state;
     if(action||!read.result)store.put(next,'current');
    }catch(e){problem=e.message;tx.abort()}
   };
   tx.onabort=()=>error(problem||'Could not save. Check browser storage.');
   tx.oncomplete=()=>{
    render(next,transact);
    if(action){$('notice').textContent='Saved on this device.';channel?.postMessage('refresh')}
   };
  }
  if(channel)channel.onmessage=()=>transact();
  transact();
 };
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{$('notice').textContent='Offline mode unavailable.'});
}
