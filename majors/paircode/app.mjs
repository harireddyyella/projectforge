import {app,signal,packet,check,validate} from './engine.mjs';
import {$,esc} from '../shared.mjs';
let pc,channel,host=false,online=false;
function attempt(fn){return async e=>{
 $('error').textContent='';
 try{await fn(e)}catch(err){$('error').textContent=err.message}
}}
function save(name,content){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
function send(data){
 check(online&&channel.readyState==='open','Connect to a classmate first.');
 check(channel.bufferedAmount<500000,'Wait for pending updates.');
 channel.send(packet(validate(data)));
}
function status(ok,label){
 online=ok;$('status').textContent=label;
 $('workspace').hidden=false;
 sync();
}
function wire(ch){
 channel=ch;
 ch.onopen=attempt(()=>{status(true,'Connected');$('connect').open=false;start()});
 ch.onclose=()=>status(false,'Disconnected. Save your work and reload to reconnect.');
 ch.onmessage=attempt(e=>{
  check(typeof e.data==='string'&&e.data.length<=48000,'Unsupported message.');
  receive(validate(JSON.parse(e.data)));
 });
}
async function begin(isHost){
 check(!pc,'Reload for a new session.');
 host=isHost;pc=new RTCPeerConnection({iceServers:[]});
 $('offer').disabled=$('join').disabled=true;
 $('status').textContent='Waiting for peer';
 pc.onconnectionstatechange=()=>{
  if(['failed','disconnected','closed'].includes(pc.connectionState))status(false,'Connection lost. Save and reload to reconnect.');
  else if(pc.connectionState==='connected'&&channel?.readyState==='open')status(true,'Connected');
 };
 if(host)wire(pc.createDataChannel(app));
 else pc.ondatachannel=e=>{if(!channel&&e.channel.label===app)wire(e.channel);else e.channel.close()};
}
async function publish(){
 await pc.setLocalDescription();
 if(pc.iceGatheringState!=='complete')await new Promise(resolve=>{
  const timer=setTimeout(resolve,5000);
  pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete'){clearTimeout(timer);resolve()}};
 });
 $('outgoing').value=JSON.stringify({app,...pc.localDescription.toJSON()});
 $('hint').textContent=host?'Send this offer to the guest. Paste their answer above and select Finish.':'Send this answer to the host. Keep this page open.';
}
$('offer').onclick=attempt(async()=>{await begin(true);await publish();$('finish').disabled=false});
$('join').onclick=attempt(async()=>{const offer=signal($('incoming').value,'offer');await begin(false);await pc.setRemoteDescription(offer);await publish()});
$('finish').onclick=attempt(async()=>{await pc.setRemoteDescription(signal($('incoming').value,'answer'));$('finish').disabled=true});
$('copy').onclick=attempt(async()=>{
 check($('outgoing').value,'Create a code first.');
 $('outgoing').select();await navigator.clipboard.writeText($('outgoing').value);$('hint').textContent='Copied. Share privately with your partner.';
});
$('leave').onclick=()=>{channel?.close();pc?.close();status(false,'Session ended. Reload to start again.')};
let mine=false;
function sync(){
 $('source').readOnly=!mine||!online;$('pass').disabled=!mine||!online;
 $('owner').textContent=!online?'Read only':mine?'You are editing':'Partner is editing';
 $('count').textContent=$('source').value.split('\n').length+' lines · '+$('source').value.length+' characters';
}
function start(){mine=host;sync();if(mine)send({type:'source',body:$('source').value})}
function receive(m){
 check(!mine,'Unexpected edit while holding control.');
 $('source').value=m.body;mine=m.type==='pass';sync();
}
$('source').value='// Pair programming session\n';
$('source').oninput=attempt(()=>{send({type:'source',body:$('source').value});sync()});
$('pass').onclick=attempt(()=>{check(mine,'Wait for control.');send({type:'pass',body:$('source').value});mine=false;sync()});
$('save').onclick=()=>save($('name').value.replace(/[^a-zA-Z0-9._-]/g,'_')||'source.txt',$('source').value);
