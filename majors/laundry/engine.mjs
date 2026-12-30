export const machines=['A','B','C'],hours=[7,8,9,10,11,12,13,14,15,16,17,18,19,20];
export function seed(date){
 return {records:[{ticket:1,date,hour:9,machine:'A',resident:'R101',status:'Booked'},{ticket:2,date,hour:9,machine:'A',resident:'R102',status:'Waiting'}]};
}
export function schedule(s,action,dates){
 const records=structuredClone(s.records);
 const {kind,date,hour,machine,ticket}=action;
 const resident=action.resident.trim().toUpperCase();
 if(!/^[A-Z0-9_-]{1,20}$/.test(resident))throw Error('Enter a resident code without spaces.');
 const active=r=>['Booked','Waiting'].includes(r.status);
 if(kind==='reserve'){
  if(!dates.includes(date)||!machines.includes(machine)||!hours.includes(hour))throw Error('Choose a valid future slot.');
  const mine=records.filter(r=>active(r)&&r.date===date&&r.resident===resident);
  if(mine.some(r=>r.hour===hour))throw Error('You already have a booking or waitlist entry at this time.');
  if(mine.length>=2)throw Error('Limit of two reservations per resident per day.');
  const occupied=records.some(r=>r.date===date&&r.machine===machine&&r.hour===hour&&r.status==='Booked');
  const status=occupied?'Waiting':'Booked';
  if(action.expected!==status)throw Error('Availability changed. Refresh the schedule before booking.');
  records.push({date,hour,machine,resident,ticket:records.length+1,status});
 }else if(kind==='cancel'){
  const record=records.find(r=>r.ticket===ticket);
  if(!record||!active(record)||record.resident!==resident||!dates.includes(record.date))throw Error('Check the resident and active reservation date.');
  const promote=record.status==='Booked';
  record.status='Cancelled';
  if(promote){
   const next=records.find(r=>r.status==='Waiting'&&record.machine===r.machine&&record.date===r.date&&record.hour===r.hour);
   if(next)next.status='Booked';
  }
 }else throw Error('Unknown reservation command.');
 return {records};
}
