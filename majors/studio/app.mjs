import {interpret,render} from './generate.mjs';
let generated=null;
import {run,stop} from '../ai.mjs';
import {initial,validate,parse,fit,sampleAt} from './engine.mjs';
import {scene} from './scene.mjs';
const $=id=>document.getElementById(id),canvas=$('screen'),ctx=canvas.getContext('2d');
let video=$('video'),duration=8,state=initial(8),time=0,key='sample',history=[],busy=false,playing=false,frame,sourceURL='',saveURL='',cancelled=false,audio,node,recorder;
const effects={Original:'none',Cinematic:'contrast(1.18) saturate(.78) brightness(.96)',Warm:'sepia(.35) saturate(1.3)',Vivid:'saturate(1.65) contrast(1.1)',Mono:'grayscale(1)'};
const say=s=>$('status').textContent=s;
function fail(e){$('error').textContent=e.message||String(e)}
function clearSave(){if(saveURL)URL.revokeObjectURL(saveURL);saveURL='';$('save').hidden=true;$('save').removeAttribute('href')}
function lock(on,canCancel=false){
 busy=on;
 for(const el of document.querySelectorAll('input,select,textarea,button'))el.disabled=on;
 $('cancel').hidden=!on||!canCancel;$('cancel').disabled=false;
 $('undo').disabled=on||!history.length;
 if(!on)modeUI();
}
const raw=()=>sourceURL?video:generated?render(generated,time,duration):scene(time);
function paint(){
 const src=raw(),box=fit(src.videoWidth||src.width,src.videoHeight||src.height,state.aspect);
 if(canvas.width!==box.width||canvas.height!==box.height){canvas.width=box.width;canvas.height=box.height}
 const w=canvas.width,h=canvas.height;
 ctx.save();ctx.filter=effects[state.look];ctx.drawImage(src,box.x,box.y,box.sw,box.sh,0,0,w,h);ctx.restore();
 if(state.title){
  ctx.save();ctx.font='bold '+Math.round(Math.min(h*.09,w*.1))+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle=state.color;ctx.shadowColor='#000';ctx.shadowBlur=7;
  ctx.fillText(state.title,w/2,h*({Top:.14,Center:.5,Bottom:.85})[state.position],w*.9);ctx.restore();
 }
 $('seek').value=time;$('clock').textContent=time.toFixed(2)+' / '+duration.toFixed(2)+' s';
 $('size').textContent=w+' × '+h;
}
function sync(){
 for(const id of ['start','end','look','aspect','title','color','position'])$(id).value=state[id];
 $('mute').checked=state.mute;video.muted=state.mute;
 $('region').style.left=state.start/duration*100+'%';$('region').style.width=(state.end-state.start)/duration*100+'%';
 $('duration').textContent=(state.end-state.start).toFixed(2)+' s';
 $('seek').max=duration;$('undo').disabled=busy||!history.length;
}
function pause(){playing=false;video.pause();cancelAnimationFrame(frame);$('play').textContent='▶ Play'}
function jump(t){
 pause();time=Math.max(0,Math.min(t,duration));
 if(sourceURL)video.currentTime=time;
 paint();
}
function commit(next,undo=false){
 validate(next,duration);
 if(!undo){history.push(state);if(history.length>50)history.shift()}
 const moved=state.start!==next.start||state.end!==next.end;
 if(moved)$('matches').replaceChildren();
 state=next;clearSave();sync();jump(moved?state.start:time);say('Edit applied.');
 try{localStorage.setItem('cutroom-'+key,JSON.stringify(state))}catch{say('Edit applied. Storage unavailable.')}
}
function attempt(fn){
 $('error').textContent='';
 try{fn()}catch(e){sync();fail(e)}
}
for(const id of ['start','end','aspect','look','position','title','color','mute'])$(id).onchange=()=>attempt(()=>{
 const v=$(id);commit({...state,[id]:id==='mute'?v.checked:v.type==='number'?v.valueAsNumber:v.value});
});
$('apply').onclick=()=>attempt(()=>commit(parse($('command').value,state,duration)));
for(const b of document.querySelectorAll('.chips button'))b.onclick=()=>{$('command').value=b.textContent;$('apply').click()};
$('in').onclick=()=>attempt(()=>commit({...state,start:+time.toFixed(2)}));
$('out').onclick=()=>attempt(()=>commit({...state,end:+time.toFixed(2)}));
$('reset').onclick=()=>attempt(()=>commit(initial(duration)));
$('restore').onclick=()=>attempt(()=>{
 const saved=localStorage.getItem('cutroom-'+key);
 if(!saved)throw Error('No saved edit for this clip.');
 commit(JSON.parse(saved));
});
$('undo').onclick=()=>attempt(()=>commit(history.pop(),true));
$('seek').oninput=()=>jump(+$('seek').value);
function wait(v,event){
 return new Promise((resolve,reject)=>{
  const done=err=>{clearTimeout(timer);v.removeEventListener('error',bad);v.removeEventListener(event,ok);if(err)reject(err);else resolve()};
  const bad=()=>done(Error('Cannot decode this clip. Try a browser-compatible MP4 or WebM.'));
  const ok=()=>done();const timer=setTimeout(bad,15000);
  v.addEventListener('error',bad);v.addEventListener(event,ok);
 });
}
async function seek(t){
 time=t;
 if(sourceURL&&(video.seeking||Math.abs(video.currentTime-t)>.001)){
  const ready=wait(video,'seeked');video.currentTime=t;await ready;
 }
 paint();
}
function init(name){
 state=initial(duration);history=[];time=0;$('clip').textContent=name;
 $('matches').replaceChildren();$('command').value='';clearSave();sync();paint();
}
async function thumbs(){
 const c=$('strip').getContext('2d');
 for(let i=0;i<10;i++){
  await seek(sampleAt(state,i,10));c.drawImage(canvas,i*96,0,95,70);
 }
 await seek(0);
}
$('demo').onclick=async()=>{
 pause();if(sourceURL)URL.revokeObjectURL(sourceURL);
 sourceURL='';generated=null;$('original').hidden=true;duration=8;key='sample';$('error').textContent='';init('Balloon valley · Sample');await thumbs();say('Sample ready.');
};
$('import').onclick=()=>$('file').click();
$('file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 e.target.value='';await loadFile(file);
};
async function loadFile(file,created=false){
 pause();lock(true);$('error').textContent='';say('Reading clip…');
 const url=URL.createObjectURL(file),v=document.createElement('video');v.preload='auto';v.playsInline=true;v.hidden=true;
 try{
  const ready=wait(v,'loadeddata');v.src=url;await ready;
  if(v.duration===Infinity){const end=wait(v,'seeked');v.currentTime=1e8;await end}
  if(!v.videoWidth||!Number.isFinite(v.duration)||v.duration<.25||v.duration>1800)throw Error('Choose a video from 0.25 seconds to 30 minutes with a readable duration.');
  if(sourceURL)URL.revokeObjectURL(sourceURL);node?.disconnect();node=null;
  video.replaceWith(v);video=v;video.id='video';sourceURL=url;duration=Math.floor(v.duration*100)/100;
  key=[file.name,file.size,file.lastModified].join('-');
  video.onseeked=()=>{if(!busy&&!playing)paint()};
  $('original').hidden=!created;if(created)$('original').href=url;
  init(file.name);await thumbs();say('Video ready. Restore a previous edit or start editing.');
 }catch(e){if(url!==sourceURL)URL.revokeObjectURL(url);fail(e);say('Import interrupted.');if(created)throw e}finally{lock(false)}
};
function tick(start,from,finish){
 const step=()=>{
  if(!playing)return;
  time=sourceURL?video.currentTime:from+(performance.now()-start)/1000;
  time=Math.min(time,state.end);paint();
  if(time>=state.end||(sourceURL&&video.ended)){pause();finish?.();return}
  frame=requestAnimationFrame(step);
 };
 step();
}
$('play').onclick=async()=>{
 if(playing){pause();return}
 try{
  if(time>=state.end-.01||time<state.start)jump(state.start);
  if(sourceURL){if(audio)await audio.resume();await video.play()}
  $('play').textContent='Ⅱ Pause';playing=true;tick(performance.now(),time);
 }catch(e){pause();fail(e)}
};
$('cancel').onclick=()=>{cancelled=true;stop();pause();if(recorder?.state==='recording')recorder.stop()};
$('search').onsubmit=async e=>{
 e.preventDefault();const prompt=$('prompt').value.trim();if(!prompt)return;
 const original=time;pause();lock(true,true);cancelled=false;$('error').textContent='';$('matches').replaceChildren();
 try{
  const rows=[],c=document.createElement('canvas');c.width=320;c.height=320;const g=c.getContext('2d',{willReadFrequently:true});
  for(let i=0;i<6;i++){
   const t=sampleAt(state,i,6);await seek(t);
   if(cancelled)throw Error('Search cancelled.');
   const src=raw(),w=src.videoWidth||src.width,h=src.videoHeight||src.height,k=320/Math.max(w,h);
   g.fillStyle='#777';g.fillRect(0,0,320,320);g.drawImage(src,(320-w*k)/2,(320-h*k)/2,w*k,h*k);
   const labels=[...new Set([prompt,'a landscape view','an indoor room','a closeup of an object','a crowd of people'])];
   const results=await run({vision:true,labels,pixels:g.getImageData(0,0,320,320)},msg=>say('Frame '+(i+1)+'/6 · '+msg));
   rows.push({t,score:results.find(r=>r.label===prompt).score});
  }
  rows.sort((a,b)=>b.score-a.score);
  for(const r of rows.slice(0,3)){
   const b=document.createElement('button');b.textContent=r.t.toFixed(2)+'s · '+Math.round(r.score*100)+'%';b.onclick=()=>jump(r.t);$('matches').append(b);
  }
  await seek(rows[0].t);say('Search complete. Preview a match and set your trim points.');
 }catch(err){jump(original);if(!cancelled)fail(err);say(cancelled?'Search cancelled.':'Search unavailable. Manual edits still work.')}finally{lock(false)}
};

$('export').onclick=async()=>{
 pause();lock(true,true);cancelled=false;clearSave();$('error').textContent='';say('Preparing export…');
 let stream,dest,watch;
 try{
  if(!window.MediaRecorder||!canvas.captureStream)throw Error('Try desktop Chrome for recording.');
  const mime=['video/webm;codecs=vp8,opus','video/webm','video/mp4'].find(t=>MediaRecorder.isTypeSupported(t));
  if(!mime)throw Error('No compatible video recorder found.');
  if(sourceURL&&!state.mute){
   audio??=new AudioContext();await audio.resume();
   if(!node){node=audio.createMediaElementSource(video);node.connect(audio.destination)}
   dest=audio.createMediaStreamDestination();node.connect(dest);
  }
  await seek(state.start);
  if(cancelled)throw Error('Cancelled.');
  stream=canvas.captureStream(30);
  if(dest)stream.addTrack(dest.stream.getAudioTracks()[0]);
  const chunks=[];recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:4500000});
  const done=new Promise((resolve,reject)=>{
   recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   recorder.onstop=resolve;recorder.onerror=()=>reject(Error('Recorder failed.'));
  });
  recorder.start(1000);paint();
  if(sourceURL)await video.play();
  playing=true;say('Exporting in real time. Keep the tab visible.');
  const finish=()=>{if(recorder?.state==='recording')recorder.stop()};
  watch=setInterval(()=>{if(sourceURL&&(video.ended||video.currentTime>=state.end)){pause();finish()}},35);
  if(cancelled){pause();finish()}else tick(performance.now(),state.start,finish);
  await done;
  if(cancelled)throw Error('Cancelled.');
  const blob=new Blob(chunks,{type:recorder.mimeType});if(!blob.size)throw Error('Empty recording. Please try again.');
  saveURL=URL.createObjectURL(blob);$('save').href=saveURL;$('save').download='cutroom.'+(mime.includes('mp4')?'mp4':'webm');$('save').hidden=false;
  say('Export ready · '+(blob.size/1e6).toFixed(2)+' MB');
 }catch(e){if(!cancelled)fail(e);say(cancelled?'Export cancelled.':'Could not export.')}
 finally{
  clearInterval(watch);pause();if(recorder?.state==='recording')recorder.stop();recorder=null;
  stream?.getTracks().forEach(t=>t.stop());if(dest)node.disconnect(dest);lock(false);
 }
};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&recorder?.state==='recording')$('cancel').click()});
$('demo').click();

function modeUI(){
 const real=$('mode').value==='real',local=location.origin==='http://127.0.0.1:8773';
 $('animationHelp').hidden=real;$('realHelp').hidden=!real;$('setup').hidden=local;
 $('generate').disabled=real&&!local;
 $('generate').textContent=real?'Generate with Gemini · Paid':'Generate animation ▶';
}
$('mode').onchange=()=>{modeUI();$('creationStatus').textContent=''};
for(const b of document.querySelectorAll('.presets button'))b.onclick=()=>$('idea').value=b.textContent;
function notice(text){say(text);$('creationStatus').textContent=text}
$('create').onsubmit=async e=>{
 e.preventDefault();
 if(busy)return;
 const prompt=$('idea').value.trim(),seconds=Number($('seconds').value),aspect=$('format').value;
 const real=$('mode').value==='real';
 if(!prompt){notice('Enter a prompt.');return}
 if(real&&(location.origin!=='http://127.0.0.1:8773'||!confirm('Send this prompt to Google for one '+seconds+' second '+aspect+' Gemini video? API charges may apply.\n\n'+prompt)))return;
 pause();lock(true);$('error').textContent='';
 try{
  if(real){
   notice('Waiting for Gemini. Keep this window open.');
   const res=await fetch('/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt,seconds,aspect,confirmed:true})});
   if(!res.ok)throw Error((await res.text()).slice(0,220));
   const file=new File([await res.blob()],'Gemini.mp4',{type:'video/mp4'});
   await loadFile(file,true);notice('Generated MP4 ready to edit.');
  }else{
   notice('Building scene…');
   const next=await interpret(prompt,notice);
   if(sourceURL)URL.revokeObjectURL(sourceURL);
   sourceURL='';$('original').hidden=true;
   generated=next;duration=seconds;key='scene-'+next.seed+'-'+seconds+'-'+aspect;
   init('Generated · '+next.kind);
   state.aspect=aspect==='9:16'?'tall':'wide';sync();await thumbs();
   notice((next.matched?'AI theme match':'Illustrated theme')+' · '+next.kind+'. Export video to save.');
   $('stage').scrollIntoView({block:'nearest'});
  }
 }catch(err){fail(err);notice(err.message||'Generation failed.')}
 finally{lock(false)}
 if(!$('error').textContent&&!playing)$('play').click();
};
modeUI();
