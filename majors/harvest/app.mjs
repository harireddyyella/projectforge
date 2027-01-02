
import {setup,$,stats,download} from '../shared.mjs';
import {sample,analyse,names} from './engine.mjs';
function draw(n){
 if(!n.left)return '<p>'+n.mean.toFixed(2)+' t/ha · '+n.n+' rows</p>';
 return '<details><summary>'+names[n.j]+' ≤ '+Number(n.split.toFixed(5))+' · '+n.n+' rows</summary><b>Yes</b>'+draw(n.left)+'<b>No</b>'+draw(n.right)+'</details>';
}
setup('pf.harvest.v1',sample,analyse,({forecast,checks,mae,baseline,outside,scenarios,tree,cut,x})=>{
 const high=Math.max(0.01,...scenarios.map(r=>r[1]));
 $('report').innerHTML='<h2>Yield estimate · '+forecast.value.toFixed(2)+' t/ha</h2>'+
 stats([['Training rows',tree.n],['Test MAE',mae.toFixed(2)],['Baseline MAE',baseline.toFixed(2)]])+
 (outside.length?'<p class="alert">Outside training range · '+outside.join(', ')+'</p>':'')+
 '<h3>Decision path</h3><p>'+(forecast.path.join(' → ')||'No useful split')+' · Mean of '+forecast.n+' observations</p>'+
 '<h3>Rainfall scenarios</h3>'+scenarios.map(([r,y])=>Math.round(r)+' mm · '+y.toFixed(2)+' t/ha<div class="bar"><i style="width:'+100*y/high+'%"></i></div>').join('')+
 '<h3>Holdout from '+cut+'</h3><p class="note">Mean absolute error (MAE) is measured in tonnes per hectare. The baseline always predicts the training mean.</p><div class="scroll"><table><tr><th>Year</th><th>Rain mm</th><th>Actual</th><th>Predicted</th></tr>'+checks.map(r=>'<tr><td>'+r.year+'</td><td>'+r.x[0]+'</td><td>'+r.y+'</td><td>'+r.estimate.toFixed(2)+'</td></tr>').join('')+'</table></div>'+
 '<details id="tree"><summary>Inspect trained tree</summary>'+draw(tree)+'</details><button id="export">Export evaluation</button>';
 $('export').onclick=()=>download('yield.csv',[['Year',...names,'Actual','Predicted'],...checks.map(r=>[r.year,...r.x,r.y,r.estimate]),['Scenario',...x,forecast.value],['Rain mm','Predicted t/ha'],...scenarios,['Test MAE',mae],['Baseline MAE',baseline]]);
});