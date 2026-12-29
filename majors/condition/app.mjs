import {$,stats,setup,download} from '../shared.mjs';
import {train,sample} from './engine.mjs';
const percent=x=>(x*100).toFixed(1)+'%';
function display({result,k,training,outside,accuracy,baseline,f1,matrix,kinds,evaluated,scale}){
  $('report').innerHTML='<h2>Predicted class · '+result.label+'</h2><p>'+result.count+' of '+k+' neighbours voted for this class. Vote share is not a calibrated probability.</p>'+
    (outside.length?'<p class="alert">Outside the training range · '+outside.join(', ')+'</p>':'')+
    '<details><summary>Inspect nearest training records</summary>'+result.nearest.map(r=>'<p>'+r.machine+' · '+r.label+' · '+r.x.join(', ')+' · distance '+r.distance.toFixed(3)+'</p>').join('')+'</details>'+
    '<h2>Held-out evaluation</h2><p>'+training+' training rows · '+evaluated.length+' test rows</p>'+
    stats([['Accuracy',percent(accuracy)],['Macro F1',f1.toFixed(3)],['Majority accuracy',percent(baseline)]])+
    '<div class="scroll"><table><tr><th>Actual ↓ / Predicted →</th>'+kinds.map(k=>'<th>'+k+'</th>').join('')+'</tr>'+
    matrix.map((row,i)=>'<tr><th>'+kinds[i]+'</th>'+row.map(n=>'<td>'+n+'</td>').join('')+'</tr>').join('')+'</table></div>'+
    '<h3>Misclassified test cases</h3>'+(evaluated.filter(r=>r.label!==r.prediction).map(r=>'<p>'+r.machine+' · '+r.x.join(', ')+' · '+r.label+' predicted as '+r.prediction+'</p>').join('')||'<p>No errors on this test split.</p>')+
    '<details><summary>Training scale</summary>'+scale.map(s=>'<p>'+s.name+' · mean '+s.centre.toFixed(2)+' · standard deviation '+s.std.toFixed(2)+(s.std===0?' (excluded)':'')+'</p>').join('')+'</details>'+
    '<button id="export">Export test predictions</button>';
  $('export').onclick=()=>download('motor-test.csv',[['Machine','Vibration','Temperature','Current','Actual','Prediction'],...evaluated.map(r=>[r.machine,...r.x,r.label,r.prediction])]);
}
setup('pf.motor.1',sample,train,display);
