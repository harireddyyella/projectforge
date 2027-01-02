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
export const itemLabels=["Service","Provider alias","Area","Hourly fee ₹"];
export const actionLabels=["Customer alias","Date","Start hour (0–23)","Whole hours"];
export const primary="Book";
export const isCase=false;
export const samples=[["Laptop setup","Tech Club","Campus",250],["Bicycle repair","Cycle Club","West gate",100]];
export const example=["Demo","today",10,2];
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
function validate([name,owner,area,fee]){integer(fee)}
function update(s,item,v,action,index){
 const [who,date,start,duration]=v;
 if(action==='Book'){
  check(day(date)>=day(today()),'Select today or a future date.');
  const hour=integer(start,0,23),end=hour+integer(duration,1,24);
  check(end<=24,'Booking extends beyond midnight.');
  for(const r of s.items.filter(r=>same(r.fields[1],item.fields[1]))){
   check(!r.events.some(e=>e.status!=='Cancelled'&&e.date===date&&hour<e.end&&end>e.hour),'Provider already booked.');
  }
  item.events.push({who,date,hour,end,detail:date+' · '+hour+':00 to '+end+':00 · ₹'+duration*item.fields[3],status:'Booked'});
 }else{
  const e=item.events[index];
  if(action==='Rate'){
   check(e.status==='Completed','Complete the booking first.');
   e.rating=integer(v[0],1,5);e.status='Rated';e.detail+=' · '+e.rating+'/5';
  }else transition(e,action,{Booked:{Cancel:'Cancelled',Complete:'Completed'}});
 }
}
function summary(item){
 const scores=item.events.filter(e=>e.rating);
 return '₹'+item.fields[3]+'/hour · '+(scores.length?(scores.reduce((n,e)=>n+e.rating,0)/scores.length).toFixed(1)+'/5':'No ratings');
}
const controls={Booked:['Complete','Cancel'],Completed:['Rate']};
