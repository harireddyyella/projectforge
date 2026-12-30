import {setup,stats,esc,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';
const money=x=>'₹'+(x/100).toFixed(2);
setup('pf.split.v1',sample,analyse,({group,expenses,rows,plan,total})=>{
 $('report').innerHTML='<h2>'+esc(group)+'</h2>'+stats([['Total',money(total)],['Members',rows.length],['Expenses',expenses.length]])+
 '<h3>Suggested repayments</h3>'+(plan.map(([a,b,x],i)=>'<div class="entry">'+esc(a+' → '+b)+' · '+money(x)+' <button data-pay="'+i+'">Record as paid</button></div>').join('')||'<p>All settled</p>')+
 '<p class="note">Recording a payment only updates the ledger. Delete its row to undo.</p><div class="scroll"><table><tr><th>Member</th><th>Spent</th><th>Share</th><th>Net</th></tr>'+rows.map(r=>'<tr><td>'+esc(r.name)+'</td><td>'+money(r.spent)+'</td><td>'+money(r.share)+'</td><td>'+money(r.net)+'</td></tr>').join('')+'</table></div><p>Positive balances receive money. Negative balances owe money.</p><button id="export">Export group ledger</button>';
 for(const btn of $('report').querySelectorAll('[data-pay]'))btn.onclick=()=>{
  const [a,b,x]=plan[btn.dataset.pay];$('paid').value=[$('paid').value.trim(),[a,b,(x/100).toFixed(2)].join(',')].filter(Boolean).join('\n');$('inputs').requestSubmit();
 };
 $('export').onclick=()=>download('ledger.csv',[[group],['Expense','Payer','Rupees','Participants'],...expenses.map(([a,b,x,c])=>[a,b,x/100,c]),['Recorded repayments'],...$('paid').value.split('\n').map(s=>s.split(',')),['Member','Spent','Share','Net'],...rows.map(r=>[r.name,r.spent/100,r.share/100,r.net/100]),['From','To','Suggested rupees'],...plan.map(([a,b,x])=>[a,b,x/100])]);
});
