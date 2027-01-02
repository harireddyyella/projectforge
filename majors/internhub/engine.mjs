export function check(condition,message){
 if(!condition) throw Error(message);
}
export function clean(s,max=40){
 const v=String(s??'').trim();
 check(v.length>0 && v.length<=max,'Use 1 to '+max+' characters.');
 return v;
}
export function day(s){
 const t=Date.parse(s+'T00:00:00Z');
 check(Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===s,'Select a valid day.');
 return t/86400000;
}
export const dateAt=n=>new Date(n*86400000).toISOString().slice(0,10);
export const itemLabels=["Role","Team","Skills separated by commas","Places"];
export const actionLabels=["Applicant alias","Your skills","Proposal"];
export const primary="Apply";
export const isCase=false;
export const samples=[["Cloud intern","Infra Club","Linux,Docker,Git",2],["Web intern","UI Club","CSS,React",1]];
export const example=["Demo","Git,Linux","Build a test pipeline"];
const same=(a,b)=>a.toLowerCase()===b.toLowerCase();
function integer(v,min=1,max=1000000){
 check(String(v).trim()&&Number.isInteger(+v)&&+v>=min&&+v<=max,'Use a whole number between '+min+' and '+max+'.');
 return +v;
}
function transition(event,action,rules){
 const next=rules[event?.status]?.[action];
 check(next,'Invalid workflow change.');
 event.status=next;
}
export function today(offset=0){
 const d=new Date(Date.now()+offset*86400000);
 return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
}
export const defaults=values=>values.map(x=>x==='today'?today():x==='later'?today(2)+'T18:00':String(x));
export function post(state,input){
 const fields=input.map(s=>clean(s,120));
 check(fields.length===itemLabels.length,'Missing listing details.');
 validate(fields);
 return {...state,items:[...state.items,{fields,id:state.items.length+1,events:[]}]};
}
export function change(state,id,values,action,index){
 const copy=structuredClone(state),item=copy.items.find(x=>x.id===id);
 check(item,'Unknown record.');
 const v=values.map(x=>clean(x,120));
 update(copy,item,v,action,index);
 copy.audit.unshift([new Date().toISOString(),id,action,action===primary||isCase?v[0]:item.events[index]?.who]);
 return copy;
}
export function initial(){
 let state={items:[],receipts:[],audit:[],serial:0};
 for(const sample of samples)state=post(state,defaults(sample));
 return state;
}
export {summary,controls};
function tags(s){return [...new Set(s.split(',').map(x=>clean(x).toLowerCase()))]}
function validate(f){tags(f[2]);integer(f[3])}
const left=item=>item.fields[3]-item.events.filter(e=>e.status==='Accepted').length;
function update(s,item,v,action,index){
 if(action==='Apply'){
  check(left(item)>0,'No places left.');
  check(!item.events.some(e=>same(e.who,v[0])),'Alias already applied.');
  const wanted=tags(item.fields[2]),mine=tags(v[1]),missing=wanted.filter(t=>!mine.includes(t));
  const score=Math.round(100*(1-missing.length/wanted.length));
  item.events.push({who:v[0],status:'Applied',score,detail:score+'% overlap · Missing '+(missing.join(', ')||'none')+' · '+v[2]});
  item.events.sort((a,b)=>b.score-a.score);
 }else{
  if(action==='Accept')check(left(item)>0,'No places left.');
  transition(item.events[index],action,{Applied:{Shortlist:'Shortlisted',Reject:'Rejected'},Shortlisted:{Offer:'Offered',Reject:'Rejected'},Offered:{Accept:'Accepted',Decline:'Declined'}});
 }
}
function summary(item){return left(item)+' places available'}
const controls={Applied:['Shortlist','Reject'],Shortlisted:['Offer','Reject'],Offered:['Accept','Decline']};
