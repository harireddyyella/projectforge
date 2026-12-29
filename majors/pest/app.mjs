import {$,esc,download} from '../shared.mjs';
import {run,stop,classify} from '../ai.mjs';
const labels=['aphids clustered on a plant','whiteflies on a leaf','mealybugs on a plant','a caterpillar eating a leaf','a grasshopper','a leafhopper','a weevil beetle','a stink bug','a ladybird beetle','a bee','a butterfly','a spider','a plant with no visible insect','an unrelated object or scene'];
const key='pf.field.v1',canvas=$('preview'),video=$('video');
let source,stream,log=[],generation=0;
try{log=JSON.parse(localStorage.getItem(key)||'[]')}catch{}
function cameraOff(){
  stream?.getTracks().forEach(t=>t.stop());stream=null;video.srcObject=null;
  video.hidden=$('off').hidden=$('capture').hidden=true;
  $('camera').hidden=false;
}
window.addEventListener('pagehide',cameraOff);
document.addEventListener('visibilitychange',()=>{if(document.hidden)cameraOff()});
function clear(){
  generation++;$('status').textContent='';$('error').textContent='';
  $('output').innerHTML='<p class="empty">Analyse the current crop to see predictions.</p>';
}
function draw(){
  clear();const w=source.width,h=source.height,z=+$('zoom').value;
  const edge=Math.min(w,h)/z;
  canvas.width=canvas.height=Math.min(768,Math.round(edge));
  canvas.getContext('2d').drawImage(source,(w-edge)/2,(h-edge)/2,edge,edge,0,0,canvas.width,canvas.height);
  canvas.hidden=false;$('zoom').disabled=$('analyse').disabled=false;
  $('scale').textContent=z+'×';
}
function setImage(img){
  cameraOff();source?.close();source=img;$('zoom').value=1;draw();
}
$('camera').onclick=async()=>{
  cameraOff();clear();
  try{
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
    if(document.hidden){cameraOff();return}
    video.srcObject=stream;await video.play();video.hidden=$('capture').hidden=$('off').hidden=false;$('camera').hidden=true;
  }catch{cameraOff();$('error').textContent='Camera unavailable. Allow camera access or upload a photo.'}
};
$('off').onclick=cameraOff;
$('capture').onclick=async()=>{try{setImage(await createImageBitmap(video))}catch{cameraOff();$('error').textContent='Unable to capture. Try a photo file.'}};
$('zoom').oninput=draw;
$('file').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  try{if(file.size>15000000||!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error();setImage(await createImageBitmap(file))}
  catch{$('error').textContent='Choose a valid JPEG, PNG or WebP under 15 MB.'}
};
function history(){
  $('export').disabled=!log.length;
  $('history').innerHTML=log.length?log.map(r=>'<div class="entry"><b>'+esc(r.prediction)+'</b> · '+r.score+'% · '+esc(r.truth)+'<br><small>'+esc(r.at)+'</small></div>').join(''):'<p>No saved observations.</p>';
}
$('export').onclick=()=>download('field-observations.csv',[['Date','Prediction','Relative score %','Verified label','Zoom','Uncertain'],...log.map(r=>[r.at,r.prediction,r.score,r.truth,r.zoom,r.uncertain])]);
$('cancel').onclick=stop;
$('analyse').onclick=async()=>{
  cameraOff();clear();const token=generation;
  const controls=['camera','analyse','zoom','file'];
  controls.forEach(k=>$(k).disabled=true);$('cancel').hidden=false;
  try{
    const pixels=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height);
    const {ranked,uncertain}=classify(await run({vision:true,labels,pixels},v=>$('status').textContent=v));
    if(token!==generation)return;
    $('status').textContent='Analysis complete';
    $('output').innerHTML='<h3>'+(uncertain?'Uncertain · try a closer image':'Closest match · '+esc(ranked[0].label))+'</h3>'+
      ranked.slice(0,5).map(r=>'<div class="row"><span>'+esc(r.label)+'</span><b>'+(100*r.score).toFixed(1)+'%</b></div><div class="bar"><i style="width:'+100*r.score+'%"></i></div>').join('')+
      '<label>Independently verified label<select id="truth"><option>Unverified</option>'+labels.map(l=>'<option>'+esc(l)+'</option>').join('')+'<option>Other</option></select></label><button id="save">Save observation</button>';
    $('save').onclick=()=>{
      const next=[{at:new Date().toISOString(),prediction:ranked[0].label,score:(100*ranked[0].score).toFixed(1),truth:$('truth').value,zoom:$('zoom').value,uncertain},...log];
      try{localStorage.setItem(key,JSON.stringify(next));log=next;history();$('save').disabled=true;$('save').textContent='Saved'}catch{$('error').textContent='Cannot save to browser storage.'}
    };
  }catch(e){$('error').textContent='Analysis unavailable. Check the model download and retry. '+e.message;$('status').textContent=''}
  finally{controls.forEach(k=>$(k).disabled=false);$('cancel').hidden=true}
};
history();
