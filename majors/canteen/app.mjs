import {$,stats,esc,download} from '../shared.mjs';
import {day,openDesk} from '../desk.mjs';
import {menu,windows,inventory,total,update,seed} from './engine.mjs';
const qty=()=>menu.map((_,i)=>Number($('qty'+i).value));
$('menu').innerHTML=menu.map(([label,price],i)=>'<label>'+label+' · ₹'+price+' <small id="left'+i+'"></small><input type="number" required min="0" max="15" id="qty'+i+'" value="0"></label>').join('');
function preview(){try{$('sum').textContent='Order total ₹'+total(qty())}catch{$('sum').textContent='Check quantities'}}
$('menu').oninput=preview;preview();
openDesk('canteen',()=>seed(day()),update,(s,save)=>{
 const {available,slots}=inventory(s);
 const closed=s.orders.filter(o=>o.state==='Collected');
 $('metrics').innerHTML=stats([['Service day',s.date],['Open tickets',s.orders.filter(o=>!['Collected','Cancelled'].includes(o.state)).length],['Collected value','₹'+closed.reduce((v,o)=>v+o.sum,0)]]);
 available.forEach((n,i)=>$('left'+i).textContent=n+' remaining');
 const last=$('slot').value;
 $('slot').innerHTML=windows.map((x,i)=>'<option value="'+x+'">'+x+' · '+slots[i]+' spaces</option>').join('');
 if(last)$('slot').value=last;
 $('cart').onsubmit=e=>{e.preventDefault();save({date:s.date,kind:'place',qty:qty(),code:$('code').value,slot:$('slot').value})};
 function board(){
  const filter=$('filter').value;
  $('orders').innerHTML=s.orders.filter(o=>!filter||o.state===filter).reverse().map(o=>{
   const button=(key,label)=>'<button data-ticket="'+o.id+'" data-action="'+key+'">'+label+'</button>';
   return '<article class="entry"><strong>#'+o.id+' · '+esc(o.code)+' · '+o.state+'</strong><p>'+o.slot+' · ₹'+o.sum+'</p><p>'+o.qty.map((q,i)=>q?menu[i][0]+' × '+q:'').filter(Boolean).join(', ')+'</p><div class="row">'+
    (o.state==='Queued'?button('Cooking','Start cooking')+button('Cancelled','Cancel'):o.state==='Cooking'?button('Ready','Mark ready'):o.state==='Ready'?button('Collected','Confirm pickup'):'')+'</div></article>';
  }).join('')||'<p>No tickets here.</p>';
 }
 board();$('filter').onchange=board;
 $('orders').onclick=e=>{const b=e.target.closest('button');if(b)save({date:s.date,id:Number(b.dataset.ticket),kind:b.dataset.action})};
 $('next').onclick=()=>save({kind:'next',date:s.date});
 $('export').onclick=()=>download('orders.csv',[['Day','Ticket','Student','Pickup','State','Rupees',...menu.map(x=>x[0])],...[...(s.past||[]),...s.orders].map(o=>[o.date||s.date,o.id,o.code,o.slot,o.state,o.sum,...o.qty])]);
});
