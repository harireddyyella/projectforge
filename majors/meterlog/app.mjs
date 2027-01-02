import {setup,stats,esc,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';

function table([heading,columns,rows]){
 const cells=(row,tag)=>'<tr>'+row.map(v=>'<'+tag+'>'+esc(v)+'</'+tag+'>').join('')+'</tr>';
 return '<h3>'+esc(heading)+'</h3>'+(rows.length?
 '<div class="scroll"><table><thead>'+cells(columns,'th')+'</thead><tbody>'+rows.map(r=>cells(r,'td')).join('')+'</tbody></table></div>':'<p>None</p>');
}
setup('pf.meterlog.v1',sample,analyse,result=>{
 const {title,stats:metrics,note,tables}=result;
 $('report').innerHTML='<h2>'+esc(title)+'</h2>'+stats(metrics)+'<p>'+esc(note||"Compute the energy gap as a percentage of feeder input. Consecutive above-threshold intervals trigger review. Missing intervals reset the streak.")+'</p>'+tables.map(table).join('')+'<button id="export">Export results · CSV</button>';
 $('export').onclick=()=>download('meterlog.csv',[[title],...metrics,[],...tables.flatMap(([name,cols,rows])=>[[],[name],cols,...rows])]);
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
