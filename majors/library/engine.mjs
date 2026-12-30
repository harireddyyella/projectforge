function datePlus(s,n){
 const d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);
}
export function seed(today){
 return {books:[['B01','Operating Systems'],['B02','Digital Design'],['B03','Graph Theory'],['B04','Machine Learning']].map(([id,title])=>({id,title,queue:[]})),loans:[{id:'B02',member:'S01',start:datePlus(today,-18),due:datePlus(today,-4),renewed:false}]};
}
export function transact(state,{kind,id,member='',title=''},today){
 const s=structuredClone(state);
 id=id.trim().toUpperCase();member=member.trim().toUpperCase();
 if(!/^[A-Z0-9_-]{1,24}$/.test(id))throw Error('Use a short copy ID without spaces.');
 const book=s.books.find(b=>b.id===id);
 if(kind==='add'){
  if(book||!title.trim()||title.trim().length>100)throw Error('Use a new copy ID and a title of 1–100 characters.');
  s.books.push({id,title:title.trim(),queue:[]});return s;
 }
 if(!book)throw Error('Copy not found.');
 const active=s.loans.find(l=>l.id===id&&!l.returned);
 if(['issue','hold','cancel'].includes(kind)&&!/^[A-Z0-9_-]{1,24}$/.test(member))throw Error('Enter a valid member ID.');
 if(kind==='issue'){
  if(active)throw Error('This copy is already issued.');
  if(book.queue.length&&book.queue[0]!==member)throw Error('Reserved for '+book.queue[0]+'.');
  if(s.loans.filter(l=>!l.returned&&l.member===member).length>=3)throw Error('Three active loans per member allowed.');
  book.queue.shift();s.loans.push({id,member,start:today,due:datePlus(today,14),renewed:false});
 }else if(kind==='hold'){
  if(!active||active.member===member||book.queue.includes(member))throw Error('A hold needs a different borrower and cannot be duplicated.');
  book.queue.push(member);
 }else if(kind==='cancel'){
  if(!book.queue.includes(member))throw Error('No hold for this member.');
  book.queue=book.queue.filter(m=>m!==member);
 }else if(kind==='return'||kind==='renew'){
  if(!active||active.member!==member)throw Error('Check the active borrower before proceeding.');
  if(kind==='return')active.returned=today;
  else{
   if(active.renewed||book.queue.length||active.due<today)throw Error('Cannot renew an overdue, reserved or previously renewed loan.');
   active.due=datePlus(active.due,7);active.renewed=true;
  }
 }else throw Error('Unknown action.');
 return s;
}
