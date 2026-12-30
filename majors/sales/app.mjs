import {setup,stats,esc,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';
const money=x=>'₹'+x.toFixed(2);
setup('pf.sales.v1',sample,analyse,({items,n,totals,revenue})=>{
 $('report').innerHTML='<h2>Sales plan · '+totals.length+' weeks</h2>'+stats([['Revenue',money(revenue)],['Products',items.length],['History',n+' weeks']])+
 '<h3>Expected revenue by week</h3>'+totals.map((t,i)=>'Week '+(n+i+1)+' · '+money(t)+'<div class="bar"><i style="width:'+100*t/(Math.max(...totals)||1)+'%"></i></div>').join('')+
 '<h3>Product contribution</h3>'+items.map((r,i)=>'<details '+(i?'':'open')+'><summary>'+esc(r.name)+' · '+money(r.revenue)+' · '+r.best.method+'</summary><p>Expected units by week · '+r.forecast.map(x=>x.toFixed(2)).join(' / ')+'</p><div class="scroll"><table><tr><th>Model</th><th>Selection MAE</th><th>Test MAE</th></tr>'+r.checks.map(c=>'<tr><td>'+c.method+'</td><td>'+c.validation.toFixed(2)+'</td><td>'+c.test.toFixed(2)+'</td></tr>').join('')+'</table></div></details>').join('')+
 '<p class="note">MAE is mean absolute error in units for one-week predictions. Each product uses the lowest selection error. Test error is measured on the next four weeks. Prices stay fixed.</p><button id="export">Export weekly forecast</button><button id="errors">Export model errors</button>';
 $('export').onclick=()=>download('sales.csv',[['Product','Week','Model','Units','Revenue'],...items.flatMap(r=>r.forecast.map((q,i)=>[r.name,n+i+1,r.best.method,q,q*r.price]))]);
 $('errors').onclick=()=>download('scores.csv',[['Product','Model','Selection MAE','Test MAE'],...items.flatMap(r=>r.checks.map(c=>[r.name,c.method,c.validation,c.test]))]);
});
