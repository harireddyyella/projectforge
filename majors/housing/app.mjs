import {setup,stats,$,download} from '../shared.mjs';
import {sample,analyse} from './engine.mjs';
const names=['Area','Bedrooms','Age'],fmt=x=>x.toFixed(2);
setup('pf.housing.v1',sample,analyse,({query,bounds,base,estimate,outside,parts,results,mae,baseline})=>{
 $('report').innerHTML='<h2>Simulation · '+query[0]+' sq ft</h2>'+stats([['Estimate in lakhs',estimate>0?fmt(estimate):'Invalid'],['Test MAE',fmt(mae)],['Mean baseline MAE',fmt(baseline)]])+
 (outside?'<p class="alert">Outside the training range. This estimate extrapolates beyond the examples.</p>':'')+
 '<h3>Model contributions</h3><p>Start from the training mean of '+fmt(base)+' lakhs. Each feature adds or subtracts the amount below.</p>'+
 parts.map((x,i)=>'<div class="entry"><strong>'+names[i]+' · '+(x>0?'+':'')+fmt(x)+'</strong> · training range '+bounds[i].join('–')+'<div class="bar"><i style="width:'+100*Math.abs(x)/(Math.max(...parts.map(Math.abs))||1)+'%;background:'+(x<0?'#ae441e':'#137a61')+'"></i></div></div>').join('')+
 '<h3>Held-out sales · lakhs</h3><p>'+(mae===baseline?'The two models have equal MAE':'Lower mean absolute error (MAE) · '+(mae<baseline?'ridge model':'mean baseline'))+'.</p><div class="scroll"><table><tr><th>Area</th><th>Actual</th><th>Predicted</th><th>Error</th></tr>'+results.map(r=>'<tr><td>'+r.x[0]+'</td><td>'+r.y+'</td><td>'+fmt(r.pred)+'</td><td>'+fmt(r.pred-r.y)+'</td></tr>').join('')+'</table></div><button id="export">Export model report</button>';
 $('export').onclick=()=>download('housing.csv',[['Area','Bedrooms','Age','Estimate'],[...query,estimate],['Mean',base],...parts.map((x,i)=>[names[i],x]),['MAE',mae],['Baseline',baseline],['Area','Bedrooms','Age','Price','Prediction','Error'],...results.map(r=>[...r.x,r.y,r.pred,r.pred-r.y])]);
});
