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
export const bays=['A1','A2','A3','B1','B2','B3'];
export function free(rows,{date,start,end}){
 day(date);
 const valid=t=>/^([01]\d|2[0-3]):[0-5]\d$/.test(t);
 check(valid(start)&&valid(end)&&start<end,'End must be later on the same day.');
 const busy=rows.filter(r=>!r.cancelled&&r.date===date&&r.start<end&&start<r.end);
 return {available:bays.filter(b=>!busy.some(r=>r.bay===b)),busy};
}
export function book(rows,slot){
 const {available,busy}=free(rows,slot);
 const vehicle=clean(slot.vehicle,16).toUpperCase().replace(/[-\s]/g,'');
 check(/^[A-Z0-9]+$/.test(vehicle),'Use a vehicle alias with letters or numbers.');
 check(available.includes(slot.bay),'Choose a free bay.');
 check(!busy.some(r=>r.vehicle===vehicle),'This vehicle already has a reservation at that time.');
 return [...rows,{...slot,vehicle,id:rows.length+1,cancelled:false}];
}
export function cancel(rows,id){
 check(rows.some(r=>r.id===id&&!r.cancelled),'Active reservation required.');
 return rows.map(r=>r.id===id?{...r,cancelled:true}:r);
}
