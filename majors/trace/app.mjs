import {setup,stats,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';
let timer;
function stop(){clearInterval(timer);if($('play'))$('play').textContent='Play'}
$('inputs').addEventListener('input',stop);
window.addEventListener('pagehide',stop);
setup('pf.trace.v1',sample,analyse,({active,runs,result,probes,peak})=>{
 stop();
 const {frames,name}=active;
 $('report').innerHTML='<h2>'+name+' sort and binary search</h2><div id="bars" class="chart" style="height:200px"></div><p id="sequence"></p><strong id="step"></strong><div id="metrics"></div>'+
 '<label>Step through the trace<input type="range" id="seek" min="0" max="'+(frames.length-1)+'" value="0"></label>'+
 '<div class="row"><button id="prev">Back</button><button id="play">Play</button><button id="next">Next</button><button id="last">Finish</button></div><label>Playback<select id="speed"><option value="650">Slow</option><option value="220" selected>Normal</option><option value="35">Fast</option></select></label>'+
 '<h3>Same input · sorting work</h3><div class="scroll"><table><tr><th>Sort</th><th>Comparisons</th><th>Writes</th><th>Equal items kept order</th></tr>'+runs.map(r=>'<tr><td>'+r.name+'</td><td>'+r.comparisons+'</td><td>'+r.writes+'</td><td>'+(r.stable?'Yes':'No')+'</td></tr>').join('')+'</table></div>'+
 '<p class="note">Observed order on this input only. Writes count main array assignments. Each merge is one playback step.</p><p>'+result+' · '+probes+' probes</p><button id="export">Export full trace</button>';
 let index=0;
 function draw(i){
  index=Math.max(0,Math.min(frames.length-1,i));
  const f=frames[index];$('seek').value=index;
  $('step').textContent=(index+1)+' / '+frames.length+' · '+f.action;
  $('sequence').textContent=f.a.map((x,j)=>f.focus.includes(j)?'['+x.v+']':x.v).join('  ');
  $('bars').innerHTML=f.a.map((x,j)=>'<i title="Value '+x.v+', original position '+x.id+'" style="height:'+Math.max(1,x.v*100/peak)+'%;background:'+(f.focus.includes(j)?'#c55217':'#3450b4')+'"></i>').join('');
  $('metrics').innerHTML=stats([['Comparisons',f.comparisons],['Writes',f.writes],['Search probes',f.probes||0]]);
  $('prev').disabled=index===0;$('next').disabled=index===frames.length-1;
  if($('next').disabled)stop();
 }
 function play(){stop();if(index===frames.length-1)draw(0);$('play').textContent='Pause';timer=setInterval(()=>draw(index+1),Number($('speed').value))}
 $('seek').oninput=e=>{stop();draw(Number(e.target.value))};
 $('play').onclick=()=>{if($('play').textContent==='Pause')stop();else play()};
 $('speed').onchange=()=>{if($('play').textContent==='Pause')play()};
 $('prev').onclick=()=>{stop();draw(index-1)};
 $('next').onclick=()=>{stop();draw(index+1)};
 $('last').onclick=()=>{stop();draw(frames.length-1)};
 $('export').onclick=()=>download('trace.csv',[['Step','Action','Comparisons','Writes','Probes','Values','Original indices'],...frames.map((f,i)=>[i+1,f.action,f.comparisons,f.writes,f.probes||0,f.a.map(x=>x.v).join(' '),f.a.map(x=>x.id).join(' ')])]);
 draw(0);
});
