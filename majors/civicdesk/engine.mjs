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
export const itemLabels=["Issue","Reporter alias","Location","Category"];
export const actionLabels=["Team alias","Work note"];
export const primary="Assign";
export const isCase=true;
export const samples=[["Broken lamp","Demo","North gate","Lighting"],["Leaky tap","Demo","East gate","Water"]];
export const example=["Maintenance","Replace fitting"];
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
function validate(f){check(f.length===4,'Enter all issue details.')}
function update(s,item,v,action,index){
 const last=item.events.at(-1);
 if(action==='Assign'){
  check(!last||last.status==='Reopened','Already assigned.');
  item.events.push({who:v[0],detail:v[1],status:'Assigned'});
 }else{
  check(index===item.events.length-1,'Use the latest event.');
  const e={who:v[0],detail:v[1],status:last.status};
  transition(e,action,{Assigned:{Resolve:'Resolved'},Resolved:{Reopen:'Reopened'}});
  item.events.push(e);
 }
}
function summary(item){return item.events.at(-1)?.status||'Open'}
const controls={Assigned:['Resolve'],Resolved:['Reopen']};
