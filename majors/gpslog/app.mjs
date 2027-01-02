import {setup,stats,esc,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';

function table([heading,columns,rows]){
 const cells=(row,tag)=>'<tr>'+row.map(v=>'<'+tag+'>'+esc(v)+'</'+tag+'>').join('')+'</tr>';
 return '<h3>'+esc(heading)+'</h3>'+(rows.length?
 '<div class="scroll"><table><thead>'+cells(columns,'th')+'</thead><tbody>'+rows.map(r=>cells(r,'td')).join('')+'</tbody></table></div>':'<p>None</p>');
}
setup('pf.gpslog.v1',sample,analyse,result=>{
 const {title,stats:metrics,note,tables}=result;
 $('report').innerHTML='<h2>'+esc(title)+'</h2>'+stats(metrics)+'<p>'+esc(note||"Haversine distance on a spherical Earth estimates segment lengths. Calculate speed from time differences and flag depot boundary transitions. Outside time assumes each reading holds until the next observation.")+'</p>'+tables.map(table).join('')+'<button id="export">Export results · CSV</button>';
 const trace=tables[0][2];
 $('report').querySelector('.stats').insertAdjacentHTML('afterend','<label>Replay positions<input id="step" type="range" min="0" max="'+(trace.length-1)+'" value="'+(trace.length-1)+'"></label><p id="position"></p><svg role="img" aria-label="Relative trail, north upward" viewBox="0 0 400 200" id="trail" style="width:100%;background:#f1f5fc;border-radius:14px"></svg>');
 const xs=trace.map(r=>r[2]),ys=trace.map(r=>r[1]);
 const x0=Math.min(...xs),y0=Math.min(...ys),scale=Math.min(368/Math.max(1e-9,Math.max(...xs)-x0),168/Math.max(1e-9,Math.max(...ys)-y0));
 const points=trace.map(r=>[16+(r[2]-x0)*scale,184-(r[1]-y0)*scale]);
 function show(){
  const i=+$('step').value,r=trace[i],[x,y]=points[i];
  $('position').textContent=r[0]+' s · '+r[1]+', '+r[2]+' · '+r[5]+' km from depot · '+r[6];
  $('trail').innerHTML='<polyline fill="none" stroke="#b5c5dd" stroke-width="3" points="'+points.join(' ')+'"/><polyline fill="none" stroke="#3345a2" stroke-width="3" points="'+points.slice(0,i+1).join(' ')+'"/><circle fill="#e34938" cx="'+x+'" cy="'+y+'" r="6"/>';
 }
 $('step').oninput=show;show();
 $('export').onclick=()=>download('gpslog.csv',[[title],...metrics,[],...tables.flatMap(([name,cols,rows])=>[[],[name],cols,...rows])]);
});

// Poll a user-selected file only while this tab stays open.
let session=0;
const watch=$('watch'),stop=$('stop');
function halt(){
 session++;watch.disabled=false;stop.disabled=true;
 $('live').textContent='Monitoring stopped.';
}
watch.hidden=stop.hidden=typeof window.showOpenFilePicker!=='function';
stop.onclick=halt;
$('inputs').addEventListener('input',()=>{if(!stop.disabled)halt()});
$('sample').addEventListener('click',halt);
$('file').addEventListener('change',halt);
watch.onclick=async()=>{
 const token=++session;
 watch.disabled=true;stop.disabled=false;
 try{
  const [handle]=await window.showOpenFilePicker();
  let last=null;
  while(token===session){
   const file=await handle.getFile();
   if(file.size>100000)throw Error('Use a rolling file under 100 KB.');
   const value=await file.text();
   if(token!==session)return;
   if(value!==last){
    $('data').value=value;
    $('data').dispatchEvent(new Event('input'));
    $('report').replaceChildren();
    $('inputs').requestSubmit();
    last=value;
   }
   $('live').textContent='Watching '+file.name+' · checked '+new Date().toLocaleTimeString();
   await new Promise(resolve=>setTimeout(resolve,5000));
  }
 }catch(e){if(token===session){halt();$('live').textContent=e.message}}
};
