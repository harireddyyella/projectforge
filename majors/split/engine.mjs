export const sample={group:'Campus trip',data:`Lunch,Asha,900,Asha Ravi Noor
Cab,Ravi,420,Asha Ravi
Tickets,Noor,510,Ravi Noor`,paid:''};
export function analyse({group,data,paid=''}){
 if(!group.trim()||group.length>80||data.length+paid.length>50000)throw Error('Enter a group name and keep the ledger under 50,000 characters.');
 const people=new Map(),expenses=[];
 function person(name){
  if(!name||!/^[-_\p{L}\p{M}0-9]{1,30}$/u.test(name))throw Error('Use one word or underscores per member name.');
  if(!people.has(name))people.set(name,{name,spent:0,share:0,net:0});
  return people.get(name);
 }
 function amount(x){
  if(!/^\d{1,7}(\.\d{1,2})?$/.test(x)||!Number(x))throw Error('Use positive amounts with up to two decimal places.');
  return Math.round(Number(x)*100);
 }
 for(const line of data.trim().split(/\r?\n/)){
  const [label,payer,value,who,...rest]=line.split(',').map(s=>s.trim());
  if(!label||!who||rest.length)throw Error('Check expense fields.');
  const members=who.split(/\s+/),sum=amount(value);
  if(new Set(members).size!==members.length)throw Error('Repeated participant on '+label);
  const p=person(payer);p.spent+=sum;p.net+=sum;
  members.forEach((name,i)=>{
   const member=person(name),share=Math.floor(sum/members.length)+Number(i<sum%members.length);
   member.share+=share;member.net-=share;
  });
  expenses.push([label,payer,sum,who]);
 }
 if(people.size>100)throw Error('Use at most 100 participants.');
 if(paid.trim())for(const line of paid.trim().split(/\r?\n/)){
  const [a,b,x,...rest]=line.split(',').map(s=>s.trim());
  if(!people.has(a)||!people.has(b)||a===b||rest.length)throw Error('Check repayment names and amount.');
  const sum=amount(x);people.get(a).net+=sum;people.get(b).net-=sum;
 }
 const rows=[...people.values()];
 const pos=rows.filter(p=>p.net>0).map(x=>({...x})).sort((a,b)=>b.net-a.net);
 const neg=rows.filter(p=>p.net<0).map(x=>({...x})).sort((a,b)=>a.net-b.net);
 const plan=[];
 let i=0,j=0;
 while(i<pos.length&&j<neg.length){
  const x=Math.min(pos[i].net,-neg[j].net);
  plan.push([neg[j].name,pos[i].name,x]);pos[i].net-=x;neg[j].net+=x;
  if(!pos[i].net)i++;if(!neg[j].net)j++;
 }
 return {group,expenses,rows,plan,total:rows.reduce((s,p)=>s+p.spent,0)};
}
