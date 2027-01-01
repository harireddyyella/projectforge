
import {$,esc,stats,download} from '../shared.mjs';
import {day,openDesk} from '../desk.mjs';
import {seed,assess,update} from './engine.mjs';
$('due').value=day(30);
openDesk('grants',()=>seed(day),(s,a)=>update(s,a,day()),(s,save)=>{
 const entries=s.awards.map(a=>({...a,why:assess(a,s.profile,day())})).sort((a,b)=>a.due.localeCompare(b.due));
 for(const [k,v] of Object.entries(s.profile))$('profile').elements.namedItem(k).value=v;
 for(const id of ['profile','add'])$(id).onsubmit=e=>{e.preventDefault();$('view').value='All';save({kind:id,...Object.fromEntries(new FormData(e.target))})};
 $('metrics').innerHTML=stats([['Matches',entries.filter(a=>!a.why.length).length],['Saved',entries.filter(a=>a.saved).length],['Marked submitted',entries.filter(a=>a.submitted).length]]);
 function render(){
  const view=$('view').value;
  $('cards').innerHTML=entries.filter(a=>view==='All'||view==='Matches'&&!a.why.length||view==='Saved'&&a.saved||view==='Submitted'&&a.submitted).map(a=>
   '<article class="entry"><strong>'+esc(a.name)+'</strong> · ₹'+a.amount+'<p>Due '+a.due+' · '+a.branch+' · '+(a.year?'Year '+a.year:'All years')+' · '+a.marks+'%</p><span class="tag">'+(a.why.length?esc(a.why.join(' · ')):'Matches profile')+'</span>'+
   '<p>Documents ready · '+a.done.length+'/'+a.docs.length+'</p>'+a.docs.map((d,i)=>'<label class="choice"><input type="checkbox" data-award="'+a.id+'" data-index="'+i+'" '+(a.done.includes(d)?'checked ':'')+(a.submitted?'disabled':'')+'> '+esc(d)+'</label>').join('')+
   '<div class="row"><button data-id="'+a.id+'" data-kind="save">'+(a.saved?'Unsave':'Save')+'</button><button data-id="'+a.id+'" data-kind="submit">'+(a.submitted?'Reopen':'Mark submitted')+'</button></div></article>').join('')||'No listings in this view.';
 }
 $('view').onchange=render;render();
 $('cards').onchange=e=>{
  const el=e.target,x=s.awards.find(a=>a.id===+el.dataset.award);
  if(x)save({kind:'doc',id:x.id,doc:x.docs[el.dataset.index],value:el.checked});
 };
 $('cards').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const x=s.awards.find(a=>a.id===+b.dataset.id),kind=b.dataset.kind;
  save({kind,id:x.id,value:kind==='save'?!x.saved:!x.submitted});
 };
 $('export').onclick=()=>download('scholarships.csv',[['Listing','Due','INR','Criteria gaps','Pending documents','Saved','Marked submitted'],...entries.map(a=>[a.name,a.due,a.amount,a.why.join(' / '),a.docs.filter(d=>!a.done.includes(d)).join(' / '),a.saved,a.submitted])]);
});