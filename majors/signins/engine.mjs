export const sample={threshold:3,minutes:10,data:`2026-10-01T08:00Z,lab01,device1,North,success,normal
2026-10-01T08:15Z,lab02,device2,West,success,normal
2026-10-01T09:00Z,lab01,device1,North,failure,normal
2026-10-01T09:02Z,lab01,device1,North,success,normal
2026-10-01T11:01Z,lab02,device3,South,failure,normal
2026-10-01T11:02Z,lab02,device3,South,failure,normal
2026-10-01T11:03Z,lab02,device3,South,failure,review
2026-10-01T11:04Z,lab02,device3,South,success,review
2026-10-01T11:15Z,lab01,device4,North,success,normal
2026-10-01T12:00Z,lab01,device1,East,success,review
2026-10-01T14:00Z,lab02,device2,West,success,normal`};
export function analyse({data,threshold,minutes}){
 const limit=Number(threshold),span=Number(minutes);
 if(!Number.isInteger(limit)||limit<2||limit>20||!Number.isInteger(span)||span<1||span>120)throw Error('Use a threshold from 2 to 20 and 1–120 minutes.');
 const seen=new Set(),users=new Map();
 const rows=data.trim().split(/\r?\n/);
 if(rows.length>2000)throw Error('Import up to 2,000 events.');
 const events=rows.map((line,i)=>{
  const [stamp,user,device,zone,status,label='unknown',...extra]=line.split(',').map(s=>s.trim());
  const time=Date.parse(stamp);
  if(extra.length||![user,device,zone].every(v=>v&&/^[a-zA-Z0-9_-]{1,30}$/.test(v))||!['success','failure'].includes(status)||!['unknown','normal','review'].includes(label)||!Number.isFinite(time)||new Date(time).toISOString().replace(':00.000Z','Z')!==stamp)throw Error('Invalid event at row '+(i+1)+'. Check the UTC minute, codes and labels.');
  const key=[stamp,user,device,zone,status].join(',');
  if(seen.has(key))throw Error('Duplicate event at row '+(i+1)+'.');
  seen.add(key);
  return {time,stamp,user,device,zone,status,label,key};
 }).sort((a,b)=>a.time-b.time);
 const scores={tp:0,fp:0,fn:0,tn:0};
 for(const e of events){
  if(!users.has(e.user))users.set(e.user,{failures:[],devices:new Set(),zones:new Set()});
  const u=users.get(e.user),why=[];
  u.failures=u.failures.filter(t=>t>=e.time-span*60000);
  if(e.status==='failure')u.failures.push(e.time);
  e.count=u.failures.length;
  if(e.count>=limit)why.push(e.status==='success'?'Success after repeated failures':'Repeated failures');
  if(e.status==='success'){
   if(u.devices.size&&!u.devices.has(e.device))why.push('New device');
   if(u.zones.size&&!u.zones.has(e.zone))why.push('New zone');
   u.devices.add(e.device);u.zones.add(e.zone);u.failures=[];
  }
  e.why=why;
  if(e.label!=='unknown')scores[why.length?(e.label==='review'?'tp':'fp'):(e.label==='review'?'fn':'tn')]++;
 }
 return {events,scores,users:users.size,alerts:events.filter(e=>e.why.length)};
}
