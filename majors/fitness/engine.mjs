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
export function minutes(n,max=1440){
 check(Number.isInteger(+n)&&+n>0&&+n<=max,'Enter whole minutes from 1 to '+max+'.');
 return +n;
}
export function record(rows,{date,activity,duration,distance},id){
 day(date);
 check(!id||rows.some(r=>r.id===id),'Unknown activity.');
 check(String(distance).trim()!==''&&+distance>=0&&+distance<=1000,'Enter distance from 0 to 1000 km.');
 const entry={date,activity:clean(activity),duration:minutes(duration),distance:+distance,id:id||Math.max(0,...rows.map(r=>r.id))+1};
 const rest=rows.filter(r=>r.id!==id);
 check(rest.filter(r=>r.date===date).reduce((n,r)=>n+r.duration,entry.duration)<=1440,'Over 24 hours of activity on one date.');
 return [...rest,entry];
}
export function week(rows,date){
 const n=day(date),start=n-((n+3)%7+7)%7;
 const days=Array.from({length:7},(_,i)=>dateAt(start+i));
 const items=rows.filter(r=>days.includes(r.date)).sort((a,b)=>a.date.localeCompare(b.date));
 return {days,items,totals:days.map(d=>items.filter(r=>r.date===d).reduce((s,r)=>s+r.duration,0)),total:items.reduce((s,r)=>s+r.duration,0),km:items.reduce((s,r)=>s+r.distance,0)};
}
