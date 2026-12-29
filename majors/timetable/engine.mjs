// One input row represents one meeting. Meetings last one period.
function rows(text,n){
  const data=text.trim().split(/\r?\n/).map((line,i)=>{
    const row=line.split(',').map(v=>v.trim());
    if(row.length!==n||row.some(v=>!v||v.length>50||/^[=+@-]/.test(v)))throw Error('Check fields on line '+(i+1)+'. Use simple comma-separated values.');
    return row;
  });
  return data;
}
function positive(v,max=5000){
  if(!/^\d+$/.test(v)||+v<1||+v>max)throw Error('Enter a whole number from 1 to '+max+'.');
  return +v;
}
export function solve({rooms,classes,days,periods}){
  days=positive(days,6);periods=positive(periods,10);
  const slots=days*periods;
  const spaces=rows(rooms,3).map(([name,seats,blocked])=>{
    const off=blocked==='none'?[]:blocked.split(' ').filter(Boolean).map(x=>positive(x,slots)-1);
    return {name,seats:positive(seats),off};
  });
  if(spaces.length>20||new Set(spaces.map(r=>r.name.toLowerCase())).size!==spaces.length)throw Error('Supply up to 20 uniquely named rooms.');
  const meetings=rows(classes,5);
  if(meetings.length>60)throw Error("Limit this lab to 60 meetings.");
  const items=meetings.map(([name,teacher,group,count,when],id)=>{
    const size=positive(count),fixed=when==='any'?-1:positive(when,slots)-1;
    const choices=[];
    for(let t=0;t<slots;t++)if(fixed<0||fixed===t)
      for(const r of spaces)if(r.seats>=size&&!r.off.includes(t))
        choices.push({slot:t+1,room:r.name,spare:r.seats-size});
    if(!choices.length)throw Error(name+' has no suitable room. Check capacity and blocked periods.');
    choices.sort((a,b)=>a.slot-b.slot||a.spare-b.spare);
    return {id,name,teacher,group,size,choices};
  });

  const order=items.slice().sort((a,b)=>a.choices.length-b.choices.length||b.size-a.size);
  const used=new Set(),plan=[];
  let visits=0;
  function search(i,greedy){
    if(i===order.length)return true;
    const {choices,...item}=order[i];
    for(const choice of choices){
      if(++visits>180000) return false;
      const keys=[choice.room,item.teacher,item.group].map((v,k)=>choice.slot+'-'+k+'-'+v.toLowerCase());
      if(keys.some(k=>used.has(k)))continue;
      keys.forEach(k=>used.add(k));
      plan.push({...item,...choice});
      if(search(i+1,greedy))return true;
      plan.pop();keys.forEach(k=>used.delete(k));
      if(greedy||visits>180000)break;
    }
    return false;
  }
  const baseline=search(0,true);
  if(!baseline){
    visits=0;
    if(!search(0,false))throw Error(visits>180000?'Search limit reached. Pin some meetings or increase available periods.':'No feasible schedule. Check shared faculty, groups and pinned periods.');
  }
  return {days,periods,baseline,visits,plan:plan.sort((a,b)=>a.slot-b.slot||a.room.localeCompare(b.room))};
}
