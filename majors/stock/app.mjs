import {setup,stats,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';
const fill=s=>s.units?(100*(1-s.missed/s.units)).toFixed(1)+'%':'No demand';
setup('pf.stock.v1',sample,analyse,({options,history,days,base,chosen})=>{
 $('report').innerHTML='<span class="tag">'+options.length+' policies compared over '+history+' training days</span><h2 style="margin-top:12px">Test period · '+days+' days</h2>'+
 stats([['Your cost','₹'+base.total],['Selected cost','₹'+chosen.total],['Cost change','₹'+(chosen.total-base.total)]])+
 '<div class="scroll"><table><tr><th>Policy</th><th>Reorder at</th><th>Lot</th><th>Fill rate</th><th>Lost units</th><th>Orders</th></tr>'+[base,chosen].map((s,i)=>'<tr><td>'+(i?'Selected':'Yours')+'</td><td>'+s.p+'</td><td>'+s.q+'</td><td>'+fill(s)+'</td><td>'+s.missed+'</td><td>'+s.orders+'</td></tr>').join('')+'</table></div>'+
 '<p class="note">The lowest training cost was ₹'+options[0].total+'. A selected policy may cost more on unseen days. Both tests restart with the same opening stock.</p>'+
 '<label>Daily ledger<select id="policy"><option value="chosen">Selected policy</option><option value="base">Your policy</option></select></label><div id="ledger"></div><button id="export">Export both ledgers</button><button id="grid">Export training scores</button>';
 const names=['Day','In','Need','Sold','Lost','End','Buy','Due','Cost ₹'];
 function show(){
  const s=$('policy').value==='base'?base:chosen;
  const peak=Math.max(1,...s.rows.map(r=>r[5]));
  $('ledger').innerHTML='<p>Closing stock · red marks unmet demand</p><div class="chart" style="overflow:auto">'+s.rows.map(r=>'<i title="Day '+r[0]+' · '+r[5]+' remaining" class="'+(r[4]?'peak':'')+'" style="height:'+Math.max(2,r[5]*100/peak)+'%"></i>').join('')+'</div><p class="note">Due means outstanding units after today’s order.</p><div class="scroll" style="max-height:330px"><table><tr>'+names.map(n=>'<th>'+n+'</th>').join('')+'</tr>'+s.rows.map(row=>'<tr>'+row.map(n=>'<td>'+n+'</td>').join('')+'</tr>').join('')+'</table></div>';
 }
 show();$('policy').onchange=show;
 $('export').onclick=()=>download('inventory.csv',[['Policy',...names],...base.rows.map(r=>['Yours',...r]),...chosen.rows.map(r=>['Selected',...r])]);
 $('grid').onclick=()=>download('training.csv',[['Point','Lot','Cost','Lost units'],...options.map(s=>[s.p,s.q,s.total,s.missed])]);
});
