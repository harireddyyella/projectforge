export const categories=['Classroom','Library','Hostel','IT','Other'];
export const priorities=['Low','Normal','High'];
export const teams=['Facilities','IT support','Student services'];
export const flow={
  Open:['assign','In progress','Assign ticket'],
  'In progress':['resolve','Resolved','Resolve ticket'],
  Resolved:['reopen','Open','Reopen ticket']
};
export function change(rows,request,at=new Date().toISOString()){
  const field=(key,max,choices)=>{
    const v=request[key]?.trim();
    if(!v||v.length>max||(choices&&!choices.includes(v)))throw Error('Check the '+key+' field.');
    return v;
  };
  const {action,id,version}=request;
  if(action==='create'){
    const ticket={id:(rows[0]?.id||0)+1,title:field('title',90),details:field('details',600),
      category:field('category',20,categories),priority:field('priority',10,priorities),
      status:'Open',team:'',version:1,events:[{action,at,message:'Ticket submitted'}]};
    return [ticket,...rows];
  }
  const old=rows.find(t=>t.id===id);
  if(!old||old.version!==version||flow[old.status][0]!==action)throw Error('Ticket changed. Refresh to continue.');
  const team=action==='assign'?field('team',30,teams):action==='resolve'?old.team:'';
  const message=action==='assign'?'Assigned to '+team:
    (action==='resolve'?'Resolved · ':'Reopened · ')+field('note',300);
  const updated={...old,status:flow[old.status][1],version:version+1,team,
    events:[...old.events,{action,message,at}]};
  return rows.map(t=>t.id===id?updated:t);
}
