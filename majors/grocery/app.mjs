import {$,esc,stats,download} from '../shared.mjs';
import {day,openDesk} from '../desk.mjs';
import {seed,plan,update} from './engine.mjs';
openDesk('grocery',seed,update,(s,save)=>{
 const send=a=>save({...a,rev:s.rev||0}),plans=s.items.map(plan);
 $('metrics').innerHTML=stats([['Available','₹'+s.budget],['To restock',plans.filter(p=>p.gap).length],['All shortages','₹'+plans.reduce((a,p)=>a+p.cost,0)]]);
 $('budget').value=s.budget;
 $('funds').onsubmit=e=>{e.preventDefault();send({kind:'budget',value:$('budget').valueAsNumber})};
 $('product').onsubmit=e=>{
  e.preventDefault();const item=Object.fromEntries(new FormData(e.target));item.name=item.name.trim();
  for(const k of ['stock','target','a','b','x','y'])item[k]=Number(item[k]);
  send({kind:'add',item});
 };
 $('basket').innerHTML=s.items.map((r,i)=>{
  const p=plans[i];
  return '<article class="entry"><strong>'+esc(r.name)+' · '+r.stock+' / '+r.target+' '+r.unit+'</strong>'+
  (p.gap?'<p>'+p.small+' × '+r.a+' + '+p.large+' × '+r.b+' '+r.unit+' · Extra '+(p.qty-p.gap)+' '+r.unit+'</p><label class="choice"><input type="checkbox" value="'+i+'" checked> Include for ₹'+p.cost+'</label>':'<p>Stocked</p>')+
  '<details><summary>Adjust pantry</summary><label>Actual quantity<input type="number" min="0" id="amount'+i+'" value="'+r.stock+'"></label><button data-update="'+i+'">Save amount</button> <button data-remove="'+i+'">Remove item</button></details></article>';
 }).join('')||'<p>Add a pantry item to start.</p>';
 const ids=()=>Array.from($('basket').querySelectorAll('input:checked'),el=>Number(el.value));
 function preview(){const amount=ids().reduce((v,i)=>v+plans[i].cost,0);$('remaining').textContent='Selected ₹'+amount+' · Remaining ₹'+(s.budget-amount)}
 $('basket').onchange=preview;preview();
 $('basket').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-update'))send({kind:'stock',index:+b.dataset.update,value:$('amount'+b.dataset.update).valueAsNumber});
  else if(confirm('Remove this item from the pantry?'))send({kind:'remove',index:+b.dataset.remove});
 };
 $('buy').onclick=()=>send({kind:'buy',ids:ids(),date:day()});
 $('receipts').innerHTML=s.history.slice().reverse().map(h=>'<p>'+h.date+' · ₹'+h.total+' · '+h.purchases.map(p=>esc(p.name)+' '+p.qty+' '+p.unit).join(', ')+'</p>').join('')||'No purchases yet.';
 $('export').onclick=()=>download('groceries.csv',[['Remaining budget',s.budget],['Name','Unit','Stock','Target','Pack A','Count A','Pack B','Count B','Rupees'],...s.items.map((r,i)=>[r.name,r.unit,r.stock,r.target,r.a,plans[i].small,r.b,plans[i].large,plans[i].cost]),['Date','Name','Quantity','Unit','Cost'],...s.history.flatMap(h=>h.purchases.map(p=>[h.date,p.name,p.qty,p.unit,p.cost]))]);
});
