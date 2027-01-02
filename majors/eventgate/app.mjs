import {app,eventMode,create,add,cancel,payload,scan,status,totals} from './engine.mjs';
import {$,esc,stats,download} from '../shared.mjs';
const key='pf.'+app+'.v1';
let state=[],current='',snapshot=null,stream=null,timer,generation=0;
const active=()=>state.find(s=>s.id===current);
const stamp=t=>new Date(t).toLocaleString();
function say(msg='',bad=false){
 $('error').textContent=bad?msg:'';
 $('notice').textContent=bad?'':msg;
}
const attempt=fn=>async e=>{try{say();await fn(e)}catch(err){say(err.message,true)}};
function save(next,id,msg){
 if(localStorage.getItem(key)!==snapshot)throw Error('Data changed in another tab. Reload to continue.');
 const raw=JSON.stringify(next);
 localStorage.setItem(key,raw);
 snapshot=raw;state=next;current=id;render();say(msg);
}
function replace(s,msg){save(state.map(t=>t.id===s.id?s:t),s.id,msg)}
function render(){
 const s=active();
 $('list').innerHTML=state.map(t=>'<option value="'+t.id+'">'+esc(t.name)+' · '+stamp(t.start)+(t.closed?' · Closed':'')+'</option>').join('');
 $('list').value=current;
 $('panel').hidden=!s;
 $('card').hidden=true;
 if(!s)return;
 const count=s.rows.filter(r=>r.time!==null).length,waiting=s.rows.filter(r=>r.standby).length;
 $('metrics').innerHTML=stats([['Registered',s.rows.length],['Present',count],eventMode?['Waitlist',waiting]:['Late',s.rows.filter(r=>status(s,r)==='Late').length]]);
 $('info').textContent=(s.closed?'Closed · ':'Started · ')+stamp(s.start)+(eventMode?' · Capacity '+s.limit:' · Late after '+s.limit+' minutes');
 $('entry').hidden=$('scanner').hidden=$('close').hidden=s.closed;
 $('records').innerHTML=s.rows.map((r,i)=>'<article class="entry"><strong>'+esc(r.name)+' · '+status(s,r)+'</strong><p>'+(r.time===null?'':stamp(r.time))+'</p>'+
 (!s.closed&&r.time===null?(!r.standby?'<button data-show="'+i+'">Show QR</button>':'')+'<button data-remove="'+i+'">Remove</button>':'')+'</article>').join('')||'Add aliases to begin.';
 if(!eventMode)$('summary').innerHTML=totals(state).map(v=>'<p>'+esc(v.name)+' · '+v.present+'/'+v.classes+' present · '+v.late+' late · '+Math.round(100*v.present/v.classes)+'%</p>').join('')||'Close a session to calculate attendance.';
}
$('create').onsubmit=attempt(e=>{
 e.preventDefault();stop();
 const s=create($('title').value,$('limit').value,!eventMode&&$('reuse').checked?active():null);
 save([s,...state],s.id,'Created '+s.name);$('title').value='';
});
$('entry').onsubmit=attempt(e=>{
 e.preventDefault();
 replace(add(active(),$('names').value.trim().split(/\r?\n/)),'Roster updated.');$('names').value='';
});
$('list').onchange=()=>{stop();current=$('list').value;say();render()};
$('close').onclick=attempt(()=>{
 if(confirm('Close permanently and mark missing entries absent?')){
  stop();replace({...active(),closed:true},'Closed. Previous codes are inactive.');
 }
});
$('records').onclick=attempt(e=>{
 const {show,remove}=e.target.dataset,s=active();
 if(remove!==undefined&&confirm('Remove this entry?'))replace(cancel(s,s.rows[remove].code),'Removed.');
 if(show===undefined)return;
 const row=s.rows[show],qr=window.qrcode(0,'M');qr.addData(payload(s,row));qr.make();
 const canvas=$('qr'),ctx=canvas.getContext('2d'),n=qr.getModuleCount(),scale=9;
 canvas.width=canvas.height=(n+8)*scale;
 ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.fillStyle='black';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale);
 $('person').textContent=row.name+' · '+s.name;
 $('png').href=canvas.toDataURL('image/png');$('png').download=app+'-'+(+show+1)+'.png';
 $('card').hidden=false;$('card').scrollIntoView({block:'nearest'});
});
function decode(source,w,h){
 if(!w||!h)return;
 const c=document.createElement('canvas'),scale=Math.min(1,1200/Math.max(w,h));
 c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));
 const ctx=c.getContext('2d');ctx.drawImage(source,0,0,c.width,c.height);
 const hit=window.jsQR(ctx.getImageData(0,0,c.width,c.height).data,c.width,c.height);
 if(!hit)return false;
 stop();
 const s=scan(active(),hit.data),r=s.rows.find(r=>payload(s,r)===hit.data);
 replace(s,r.name+' · '+status(s,r));return true;
}
$('file').onchange=attempt(async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 stop();const token=generation;
 if(f.size>8000000)throw Error('Use an image below 8 MB.');
 const img=await createImageBitmap(f);
 try{if(token===generation&&!decode(img,img.width,img.height))throw Error('No QR found. Use a clear image.')}finally{img.close()}
});
function stop(){
 generation++;clearInterval(timer);stream?.getTracks().forEach(t=>t.stop());stream=null;
 $('preview').srcObject=null;$('preview').hidden=true;$('stop').hidden=true;$('camera').disabled=false;
}
$('stop').onclick=stop;
$('camera').onclick=attempt(async()=>{
 stop();const token=generation;
 $('camera').disabled=true;$('stop').hidden=false;
 try{
  const feed=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
  if(token!==generation){feed.getTracks().forEach(t=>t.stop());return}
  stream=feed;const v=$('preview');v.srcObject=stream;v.hidden=false;await v.play();
  if(token===generation)timer=setInterval(()=>{try{decode(v,v.videoWidth,v.videoHeight)}catch(e){stop();say(e.message,true)}},350);
 }catch(e){if(token===generation){stop();throw Error('Camera unavailable. Allow access over HTTPS or upload a QR image.')}}
});
window.addEventListener('pagehide',stop);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
$('export').onclick=()=>download(app+'.csv',[['Session','Start','Alias','Status','Scan time'],...state.flatMap(s=>s.rows.map(r=>[s.name,new Date(s.start).toISOString(),r.name,status(s,r),r.time===null?'':new Date(r.time).toISOString()]))]);
attempt(()=>{
 snapshot=localStorage.getItem(key);
 if(snapshot){state=JSON.parse(snapshot);current=state[0]?.id;render()}
 else{
  const s=add(create(eventMode?'Sample workshop':'Sample DBMS class',eventMode?2:10),['Demo A','Demo B','Demo C']);
  save([s],s.id,'Sample loaded. Create a new session for your own roster.');
 }
})();