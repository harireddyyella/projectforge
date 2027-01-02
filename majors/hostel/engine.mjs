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
export function register(state,room){
 room=clean(room,16).toUpperCase();
 check(!state.rooms.includes(room),'Room already registered.');
 return {...state,rooms:[...state.rooms,room]};
}
export const priorities=['Urgent','Normal','Low'];
export function report(state,{room,priority,issue}){
 check(state.rooms.includes(room)&&priorities.includes(priority),'Choose a registered room and priority.');
 const ticket={id:state.rows.length+1,room,priority,issue:clean(issue,160),status:'Open',history:[new Date().toISOString()+' Open']};
 return {...state,rows:[...state.rows,ticket]};
}
export function advance(state,id,person){
 const ticket=state.rows.find(t=>t.id===id);
 check(ticket,'Unknown ticket.');
 const status={Open:'Assigned',Assigned:'Resolved',Resolved:'Open'}[ticket.status];
 const owner=status==='Assigned'?clean(person,30):status==='Open'?'':ticket.owner;
 const history=[...ticket.history,new Date().toISOString()+' '+status+' '+owner];
 return {...state,rows:state.rows.map(t=>t.id===id?{...t,status,owner,history}:t)};
}
