export function seed(date){
 return {reports:[['Lost','Blue steel bottle','Library'],['Found','Blue bottle with sticker','Library'],['Found','Black charging cable','Lab'],['Lost','Grey pencil case','Block A']].map(([type,item,place],i)=>({id:i+1,type,item,place,date})),reviews:[]};
}
const words=s=>new Set(s.normalize('NFC').toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu)||[]);
export function candidates(s){
 const out=[],open=s.reports.filter(x=>!x.link);
 const rejected=new Set(s.reviews.filter(x=>x.status==='Rejected').map(x=>x.a+'-'+x.b));
 for(const a of open.filter(x=>x.type==='Lost')){
  const left=words(a.item);
  for(const b of open.filter(x=>x.type==='Found'&&x.date>=a.date)){
   if(rejected.has(a.id+'-'+b.id))continue;
   const right=words(b.item),common=[...left].filter(t=>right.has(t));
   if(!common.length)continue;
   const days=(Date.parse(b.date)-Date.parse(a.date))/86400000;
   const location=a.place.toLowerCase()===b.place.toLowerCase();
   const score=Math.round(70*common.length/(left.size+right.size-common.length)+(location?20:0)+10/(1+days));
   out.push({a:a.id,b:b.id,score,common,days,location});
  }
 }
 return out.sort((x,y)=>y.score-x.score);
}
export function update(state,p,today){
 const s=structuredClone(state);
 if(p.kind==='add'){
  const item=p.item.trim(),place=p.place.trim(),{date,type}=p;
  if(!['Lost','Found'].includes(type)||!words(item).size||!place||item.length>100||place.length>60||s.reports.length>=250)throw Error('Use a descriptive item, a location and up to 250 reports.');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||date>today)throw Error('Choose a valid date through today.');
  s.reports.push({type,item,place,date,id:s.reports.length+1});return s;
 }
 if(p.kind==='undo'){
  const record=s.reviews[p.index];
  if(!record||record.status==='Reopened')throw Error('Review already changed.');
  if(record.status==='Returned')for(const id of [record.a,record.b])delete s.reports[id-1].link;
  record.status='Reopened';return s;
 }
 const match=candidates(s).find(x=>x.a===p.a&&x.b===p.b);
 if(!match||!['Returned','Rejected'].includes(p.kind))throw Error('Pair unavailable. Review current matches.');
 if(p.kind==='Returned'){
  s.reports[p.a-1].link=p.b;s.reports[p.b-1].link=p.a;
 }
 s.reviews.push({...match,status:p.kind,date:today});return s;
}
