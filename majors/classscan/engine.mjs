export const app='classscan',eventMode=false;
function check(ok,message){if(!ok)throw Error(message)}
function clean(s){
 const v=String(s??'').trim();
 check(v.length&&v.length<=50,'Use 1–50 characters per name.');
 return v;
}
const key=()=>crypto.randomUUID();
export function create(name,limit,previous=null,now=Date.now()){
 const max=eventMode?500:600;
 check(String(limit).trim()&&Number.isInteger(+limit)&&+limit>=(eventMode?1:0)&&+limit<=max,'Invalid setting.');
 const rows=eventMode||!previous?[]:previous.rows.map(r=>({name:r.name,code:key(),time:null,standby:false}));
 return {name:clean(name),limit:+limit,id:key(),start:now,closed:false,rows};
}
export function add(session,names){
 check(!session.closed,'Session closed.');
 const rows=session.rows.slice();
 for(const value of names){
  const name=clean(value);
  check(!rows.some(r=>r.name.toLowerCase()===name.toLowerCase()),'Already listed · '+name);
  check(rows.length<500,'Limit is 500 per session.');
  rows.push({name,code:key(),time:null,standby:eventMode&&rows.length>=session.limit});
 }
 return {...session,rows};
}
export function cancel(session,code){
 const row=session.rows.find(r=>r.code===code);
 check(!session.closed&&row&&row.time===null,'Only unscanned entries can be removed.');
 const rows=session.rows.filter(r=>r.code!==code).map((r,i)=>({...r,standby:eventMode&&i>=session.limit}));
 return {...session,rows};
}
export function payload(session,row){return [app,session.id,row.code].join('/')}
export function scan(session,raw,now=Date.now()){
 check(!session.closed,'Session closed.');
 const row=session.rows.find(r=>payload(session,r)===raw);
 check(row,'Unrecognized QR or different session.');
 check(!row.standby,'Guest on waitlist.');
 check(row.time===null,'Already checked in · '+row.name);
 check(now>=session.start,'Check the device clock.');
 return {...session,rows:session.rows.map(r=>r===row?{...r,time:now}:r)};
}
export function status(session,row){
 if(row.standby)return 'Waitlist';
 if(row.time===null)return session.closed?'Absent':'Pending';
 if(!eventMode&&row.time-session.start>session.limit*60000)return 'Late';
 return eventMode?'Checked in':'On time';
}
export function totals(sessions){
 const map=new Map();
 for(const s of sessions.filter(s=>s.closed))for(const r of s.rows){
  if(r.standby)continue;
  const k=r.name.toLowerCase(),v=map.get(k)||{name:r.name,classes:0,present:0,late:0};
  v.classes++;if(r.time!==null)v.present++;if(status(s,r)==='Late')v.late++;
  map.set(k,v);
 }
 return [...map.values()];
}