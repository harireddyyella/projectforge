export const categories=['Housing','Food','Travel','Study','Other'];
export function amount(raw){
 const str=String(raw).trim();
 if(!/^\d{1,7}(\.\d{1,2})?$/.test(str)||Number(str)<=0)throw Error('Use a positive amount with up to two decimal places.');
 return Math.round(Number(str)*100);
}
function checkMonth(m){
 if(!/^(19|20|21)\d\d-(0[1-9]|1[0-2])$/.test(m))throw Error('Choose a month between 1900 and 2199.');
}
export function seed(date){
 const m=date.slice(0,7);
 return {limits:{[m]:{Housing:500000,Food:250000,Travel:80000,Study:50000,Other:40000}},entries:[
 {id:1,date:m+'-01',category:'Income',memo:'Sample allowance',value:1000000},
 {id:2,date:m+'-01',category:'Housing',memo:'Sample rent',value:480000},
 {id:3,date,category:'Food',memo:'Sample lunch',value:9500}
 ],next:4};
}
export function update(state,a){
 const s=structuredClone(state);
 if(a.kind==='budget'){
  checkMonth(a.month);if(!categories.includes(a.category))throw Error('Choose a spending category.');
  (s.limits[a.month]??={})[a.category]=amount(a.value);
 }else if(a.kind==='copy'){
  checkMonth(a.month);const source=previous(a.month);
  if(!s.limits[source])throw Error('No limits were set last month.');
  s.limits[a.month]={...s.limits[source],...s.limits[a.month]};
 }else if(a.kind==='toggle'){
  const row=s.entries.find(r=>r.id===a.id);
  if(!row||!!row.void!==a.expected)throw Error('Record changed. Check the ledger.');
  row.void=!row.void;
 }else if(a.kind==='entry'){
  checkMonth(a.date.slice(0,7));
  if(!/^\d{4}-\d\d-\d\d$/.test(a.date)||!Number.isFinite(Date.parse(a.date))||new Date(a.date).toISOString().slice(0,10)!==a.date)throw Error('Choose a valid transaction date.');
  const memo=a.memo.trim();
  if(!memo||memo.length>80||![...categories,'Income'].includes(a.category))throw Error('Enter a description and category.');
  s.entries.push({id:s.next++,memo,category:a.category,date:a.date,value:amount(a.value)});
 }else throw Error('Unknown change.');
 return s;
}
export function previous(m){
 checkMonth(m);
 const d=new Date(m+'-01T00:00:00Z');d.setUTCMonth(d.getUTCMonth()-1);return d.toISOString().slice(0,7);
}
export function summary(s,month){
 checkMonth(month);
 const rows=s.entries.filter(r=>r.date.startsWith(month));
 const total=list=>list.reduce((sum,r)=>sum+(r.void?0:r.value),0);
 const income=total(rows.filter(r=>r.category==='Income'));
 const spent=total(rows.filter(r=>r.category!=='Income'));
 const last=previous(month);
 const breakdown=categories.map(category=>({category,limit:s.limits[month]?.[category]||0,spent:total(rows.filter(r=>r.category===category)),prior:total(s.entries.filter(r=>r.date.startsWith(last)&&r.category===category))}));
 return {income,spent,net:income-spent,rows,breakdown};
}