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
export const itemLabels=["Product","Seller","Category","Unit price ₹","Stock"];
export const actionLabels=["Buyer alias","Quantity"];
export const primary="Add to cart";
export const isCase=false;
export const samples=[["Notebook","Campus Store","Supplies",60,20],["Pencil","Student Co-op","Stationery",10,30]];
export const example=["Demo",2];
const same=(a,b)=>a.toLowerCase()===b.toLowerCase();
function integer(v,min=1,max=1000000){
 check(String(v).trim()&&Number.isInteger(+v)&&+v>=min&&+v<=max,'Use a whole number between '+min+' and '+max+'.');
 return +v;
}
function transition(event,action,rules){
 const next=rules[event?.status]?.[action];
 check(next,'Invalid workflow change.');
 event.status=next;
}
export function today(offset=0){
 const d=new Date(Date.now()+offset*86400000);
 return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
}
export const defaults=values=>values.map(x=>x==='today'?today():x==='later'?today(2)+'T18:00':String(x));
export function post(state,input){
 const fields=input.map(s=>clean(s,120));
 check(fields.length===itemLabels.length,'Missing listing details.');
 validate(fields);
 return {...state,items:[...state.items,{fields,id:state.items.length+1,events:[]}]};
}
export function change(state,id,values,action,index){
 const copy=structuredClone(state),item=copy.items.find(x=>x.id===id);
 check(item,'Unknown record.');
 const v=values.map(x=>clean(x,120));
 update(copy,item,v,action,index);
 copy.audit.unshift([new Date().toISOString(),id,action,action===primary||isCase?v[0]:item.events[index]?.who]);
 return copy;
}
export function initial(){
 let state={items:[],receipts:[],audit:[],serial:0};
 for(const sample of samples)state=post(state,defaults(sample));
 return state;
}
export {summary,controls};
function validate(f){integer(f[3]);integer(f[4])}
const left=item=>item.fields[4]-item.events.filter(e=>!['Cart','Removed'].includes(e.status)).reduce((n,e)=>n+e.qty,0);
function update(s,item,v,action,index){
 if(action==='Add to cart'){
  const qty=integer(v[1]);
  check(qty<=left(item),'Not enough stock.');
  item.events.push({who:v[0],qty,total:qty*item.fields[3],detail:qty+' units · ₹'+qty*item.fields[3],status:'Cart'});
 }else if(action==='Checkout'){
  const buyer=item.events[index].who;
  check(item.events[index].status==='Cart','Cart required.');
  const order=++s.serial,totals=new Map();
  for(const product of s.items){
   const batch=product.events.filter(e=>same(e.who,buyer)&&e.status==='Cart');
   check(batch.reduce((n,e)=>n+e.qty,0)<=left(product),'Insufficient stock for '+product.fields[0]+'. Remove a cart line.');
   const seller=product.fields[1];
   for(const e of batch){
    totals.set(seller,(totals.get(seller)||0)+e.total);
    e.status='Paid in simulation';e.detail+=' · Order '+order;
   }
  }
  s.receipts.unshift('Order '+order+' · '+buyer+' · '+[...totals].map(([label,value])=>label+' ₹'+value).join(' + ')+' · Total ₹'+[...totals.values()].reduce((a,b)=>a+b,0));
 }else transition(item.events[index],action,{Cart:{Remove:'Removed'},'Paid in simulation':{Ship:'Shipped'},Shipped:{Deliver:'Delivered'}});
}
function summary(item){return '₹'+item.fields[3]+' each · '+left(item)+' in stock'}
const controls={Cart:['Checkout','Remove'],'Paid in simulation':['Ship'],Shipped:['Deliver']};
