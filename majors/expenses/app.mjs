
import {$,esc,stats,download} from '../shared.mjs';
import {day,openDesk} from '../desk.mjs';
import {categories,seed,update,summary} from './engine.mjs';
const money=n=>'₹'+(n/100).toFixed(2);
$('date').value=day();$('month').value=day().slice(0,7);
for(const id of ['category','bucket','filter'])$(id).innerHTML+=[...categories,...(id==='bucket'?[]:['Income'])].map(c=>'<option>'+c+'</option>').join('');
openDesk('expenses',()=>seed(day()),update,(s,save)=>{
 function draw(){
  const m=$('month').value;
  if(!m||!$('month').validity.valid){$('month').value=day().slice(0,7);return draw()}
  const {rows,breakdown,net,income,spent}=summary(s,m);
  $('metrics').innerHTML=stats([['Income',money(income)],['Expenses',money(spent)],['Net for month',money(net)]]);
  $('chart').innerHTML=breakdown.map(r=>'<div class="entry"><strong>'+r.category+' · '+money(r.spent)+'</strong> '+(r.limit?'of '+money(r.limit):'· No limit')+(r.spent>r.limit&&r.limit?' <span class="alert">Over by '+money(r.spent-r.limit)+'</span>':'')+
    (r.limit?'<div class="bar"><i style="width:'+Math.min(100,r.spent/r.limit*100)+'%;background:'+(r.spent>r.limit?'#b23a21':'#0e795e')+'"></i></div>':'')+'<small>Previous month · '+money(r.prior)+'</small></div>').join('');
  $('rows').innerHTML=rows.filter(r=>!$('filter').value||r.category===$('filter').value).sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id).map(r=>'<article class="entry"><strong>'+esc(r.memo)+'</strong> · '+money(r.value)+(r.void?' · Voided':'')+'<p>'+r.date+' · '+r.category+'</p><button data-id="'+r.id+'" data-void="'+!!r.void+'">'+(r.void?'Restore':'Void entry')+'</button></article>').join('')||'No entries in this view.';
  $('export').onclick=()=>download('expenses-'+m+'.csv',[['Date','Category','Note','Rupees','Status'],...rows.map(r=>[r.date,r.category,r.memo,r.value/100,r.void?'Voided':'Active']),['Category','Limit','Spent','Previous'],...breakdown.map(r=>[r.category,r.limit?r.limit/100:'',r.spent/100,r.prior/100])]);
 }
 $('month').onchange=()=>{draw();$('date').value=$('month').value+'-01'};
 $('filter').onchange=draw;
 $('transaction').onsubmit=e=>{e.preventDefault();$('month').value=$('date').value.slice(0,7);$('filter').value='';save({kind:'entry',...Object.fromEntries(new FormData(e.target))})};
 $('budget').onsubmit=e=>{e.preventDefault();save({kind:'budget',month:$('month').value,category:$('bucket').value,value:$('limit').value})};
 $('copy').onclick=()=>save({kind:'copy',month:$('month').value});
 $('rows').onclick=e=>{const b=e.target.closest('button');if(b)save({kind:'toggle',id:+b.dataset.id,expected:b.dataset.void==='true'})};
 draw();
});