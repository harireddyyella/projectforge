import {$,esc,stats,download} from '../shared.mjs';
import {day,openDesk} from '../desk.mjs';
import {seed,update,candidates} from './engine.mjs';
$('date').value=$('date').max=day();
openDesk('lost',()=>seed(day()),(s,a)=>update(s,a,day()),(s,save)=>{
 const pairs=candidates(s),open=s.reports.filter(x=>!x.link);
 $('metrics').innerHTML=stats([['Open reports',open.length],['Possible pairs',pairs.length],['Returned',(s.reports.length-open.length)/2]]);
 $('add').onsubmit=e=>{e.preventDefault();save({kind:'add',...Object.fromEntries(new FormData(e.target))})};
 const describe=id=>{const r=s.reports[id-1];return esc('#'+id+' '+r.item+' · '+r.place+' · '+r.date)};
 function draw(){
  const q=$('search').value.trim().toLowerCase();
  const ids=new Set(s.reports.filter(r=>[r.item,r.place,'#'+r.id].join(' ').toLowerCase().includes(q)).map(r=>r.id));
  $('records').innerHTML=s.reports.filter(r=>ids.has(r.id)).reverse().map(r=>'<p>'+r.type+' '+describe(r.id)+(r.link?' · Returned with #'+r.link:'')+'</p>').join('')||'No reports';
  const relevant=pairs.filter(p=>ids.has(p.a)||ids.has(p.b));
  $('pairs').innerHTML=relevant.slice(0,30).map(p=>'<article class="entry"><strong>Match score '+p.score+'/100</strong><p>Lost '+describe(p.a)+'</p><p>Found '+describe(p.b)+'</p><small>'+esc(p.common.join(', '))+' · '+p.days+' days apart · '+(p.location?'same location':'different locations')+'</small><div class="row"><button data-pair="'+p.a+','+p.b+'" data-kind="Returned">Confirm handover</button><button data-pair="'+p.a+','+p.b+'" data-kind="Rejected">Dismiss pair</button></div></article>').join('')||'<p>No matching pairs. Check the reports and wording.</p>';
  if(relevant.length>30)$('pairs').insertAdjacentHTML('beforeend','<p>Showing the top 30. Search by report ID to narrow results.</p>');
 }
 $('search').oninput=draw;draw();
 $('pairs').onclick=e=>{const b=e.target.closest('button');if(b){const [a,c]=b.dataset.pair.split(',').map(Number);save({kind:b.dataset.kind,a,b:c})}};
 $('history').innerHTML=s.reviews.map((r,i)=>'<p>#'+r.a+' and #'+r.b+' · '+r.status+' '+(r.status==='Reopened'?'':'<button data-undo="'+i+'">Reopen</button>')+'</p>').reverse().join('')||'No decisions yet';
 $('history').onclick=e=>{if(e.target.dataset.undo)save({kind:'undo',index:Number(e.target.dataset.undo)})};
 $('export').onclick=()=>download('reports.csv',[['ID','Type','Description','Place','Date','Returned with'],...s.reports.map(r=>[r.id,r.type,r.item,r.place,r.date,r.link||'']),['Lost','Found','Score','Decision','Date'],...s.reviews.map(r=>[r.a,r.b,r.score,r.status,r.date])]);
});
