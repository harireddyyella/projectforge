import {$,esc,stats,download} from '../shared.mjs';
import {day,openDesk} from '../desk.mjs';
openDesk('library',()=>seed(day()),(s,a)=>transact(s,a,day()),render);
import {seed,transact} from './engine.mjs';
function render(s,save){
 const active=s.loans.filter(l=>!l.returned),today=day();
 $('metrics').innerHTML=stats([['Copies',s.books.length],['On loan',active.length],['Overdue',active.filter(l=>l.due<today).length]]);
 $('add').onsubmit=e=>{e.preventDefault();save({kind:'add',id:$('copy').value,title:$('title').value})};
 function show(){
  const query=$('filter').value.toLowerCase();
  $('list').innerHTML=s.books.map(b=>{
   const l=active.find(x=>x.id===b.id);
   if(![b.id,b.title,l?.member,...b.queue].join(' ').toLowerCase().includes(query)||$('late').checked&&(!l||l.due>=today))return '';
   const button=(kind,text)=>'<button data-id="'+b.id+'" data-action="'+kind+'" data-user="'+(l?.member||'')+'">'+text+'</button>';
   return '<article class="entry"><strong>'+esc(b.id+' · '+b.title)+'</strong><p>'+ (l?esc(l.member)+' · '+(l.due<today?'Overdue since ':'Due ')+l.due+(l.renewed?' · Renewed':''):b.queue.length?'Reserved for '+esc(b.queue[0]):'Available')+'</p>'+
   (b.queue.length?'<p>Hold queue · '+esc(b.queue.join(' → '))+'</p>':'')+
   '<div class="row">'+(l?button('return','Return')+button('renew','Renew')+button('hold','Join queue'):button('issue','Issue'))+(b.queue.length?button('cancel','Cancel hold'):'')+'</div></article>';
  }).join('')||'<p>No matching copies.</p>';
 }
 $('filter').oninput=show;$('late').onchange=show;show();
 $('list').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const {id,action:kind,user}=b.dataset;
  save({id,kind,member:['return','renew'].includes(kind)?user:$('member').value});
 };
 $('history').innerHTML=s.loans.slice().reverse().map(l=>'<p>'+esc(l.id+' · '+l.member+' · '+l.start+' → '+(l.returned||'Due '+l.due))+'</p>').join('');
 $('export').onclick=()=>download('loans.csv',[['Copy','Title','Member','Issued','Due','Renewed','Returned'],...s.loans.map(l=>[l.id,s.books.find(b=>b.id===l.id).title,l.member,l.start,l.due,l.renewed,l.returned||'']),['Copy','Title','Hold queue'],...s.books.map(b=>[b.id,b.title,b.queue.join(' ')])]);
}
