import {$,setup,stats,esc,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';
const ratio=(a,b)=>b?(a*100/b).toFixed(1)+'%':'—';
const storage='pf.signins.reviews';
let decisions={};
try{decisions=JSON.parse(localStorage.getItem(storage))||{}}catch{}
setup('pf.signins.v1',sample,analyse,({events,alerts,scores,users})=>{
 const {tp,fp,fn,tn}=scores;
 $('report').innerHTML='<h2>Review queue · '+alerts.length+' alerts</h2>'+stats([['Accounts',users],['Precision',ratio(tp,tp+fp)],['Recall',ratio(tp,tp+fn)]])+
 '<p>Flagged correctly '+tp+' · False alerts '+fp+' · Missed '+fn+' · Correctly cleared '+tn+'</p><p class="note">Only labelled events contribute to these metrics. Manual review decisions are recorded separately.</p>'+
 '<div class="row"><label>Account<select id="account"><option value="">All accounts</option>'+[...new Set(events.map(e=>e.user))].map(u=>'<option>'+esc(u)+'</option>').join('')+'</select></label><label>View<select id="view"><option>Alerts</option><option>Pending</option><option>Missed</option><option>All events</option></select></label></div><div id="queue" style="max-height:480px;overflow:auto"></div><button id="export">Export incident ledger</button>';
 function draw(){
  const view=$('view').value,account=$('account').value;
  $('queue').innerHTML=events.map((e,i)=>{
   const decision=decisions[e.key]||'Pending';
   if(account&&account!==e.user)return '';
   if(view==='Missed'?(e.why.length||e.label!=='review'):view!=='All events'&&(!e.why.length||view==='Pending'&&decision!=='Pending'))return '';
   return '<article class="entry"><strong>'+esc(e.user)+' · '+esc(e.why.join(' / ')||'No rule matched')+'</strong><p>'+e.stamp+' · '+e.status+' · '+esc(e.device)+' · '+esc(e.zone)+'</p><small>Recent failures '+e.count+' · Label '+e.label+'</small><label>Decision<select data-index="'+i+'">'+['Pending','Expected','Investigate'].map(d=>'<option '+(decision===d?'selected':'')+'>'+d+'</option>').join('')+'</select></label></article>';
  }).join('')||'<p>Nothing in this view.</p>';
 }
 draw();$('view').onchange=draw;$('account').onchange=draw;
 $('queue').onchange=e=>{
  const item=events[Number(e.target.dataset.index)];decisions[item.key]=e.target.value;
  try{localStorage.setItem(storage,JSON.stringify(decisions));$('notice').textContent='Review saved on this device.'}catch{$('notice').textContent='Review in memory only. Export before leaving.'}
  draw();
 };
 $('export').onclick=()=>download('incidents.csv',[['UTC','Account','Device','Zone','Result','Label','Failures','Rules','Decision'],...events.map(e=>[e.stamp,e.user,e.device,e.zone,e.status,e.label,e.count,e.why.join(' / '),decisions[e.key]||'Pending'])]);
});
