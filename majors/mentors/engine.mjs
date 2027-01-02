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
export function tags(text){
 return [...new Set(clean(text,160).toLowerCase().split(',').map(s=>clean(s)))];
}
export function add(rows,{mentor,skills,capacity}){
 mentor=clean(mentor);
 check(!rows.some(m=>m.mentor.toLowerCase()===mentor.toLowerCase()),'Mentor alias already exists.');
 check(Number.isInteger(+capacity)&&+capacity>=1&&+capacity<=50,'Use 1–50 seats.');
 return [...rows,{id:rows.length+1,mentor,skills:tags(skills),capacity:+capacity,requests:[]}];
}
export const seats=m=>m.capacity-m.requests.filter(r=>r.status==='Accepted').length;
export function match(rows,topics){
 const wanted=tags(topics);
 return rows.map(m=>{
  const common=wanted.filter(s=>m.skills.includes(s));
  return {...m,common,score:Math.round(100*common.length/wanted.length)};
 }).sort((a,b)=>b.score-a.score||seats(b)-seats(a)||a.id-b.id);
}
export function update(rows,id,student,goal,action,index){
 const m=rows.find(r=>r.id===id);
 check(m,'Unknown mentor.');
 let requests;
 if(action==='Request'){
  student=clean(student);
  check(!m.requests.some(r=>r.student.toLowerCase()===student.toLowerCase()&&['Pending','Accepted'].includes(r.status)),'Request already active.');
  requests=[...m.requests,{student,goal:clean(goal,160),status:'Pending'}];
 }else{
  const old=m.requests[index];
  check(old&&({Pending:['Accept','Decline'],Accepted:['Complete']}[old.status]?.includes(action)),'Invalid request change.');
  if(action==='Accept')check(seats(m)>0,'No seats remain. Complete a session first.');
  const status={Accept:'Accepted',Decline:'Declined',Complete:'Completed'}[action];
  requests=m.requests.map(r=>r===old?{...r,status}:r);
 }
 return rows.map(r=>r===m?{...m,requests}:r);
}
