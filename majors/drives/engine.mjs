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
function grade(value){
 check(String(value).trim()&&+value>=0&&+value<=10,'CGPA must be between 0 and 10.');
 return +value;
}
export function profile(name,branch,gpa){
 return {name:clean(name),branch:clean(branch).toUpperCase(),gpa:grade(gpa)};
}
export function add(rows,{role,branches,min,deadline}){
 day(deadline);
 const allowed=[...new Set(clean(branches,100).split(',').map(b=>clean(b).toUpperCase()))];
 return [...rows,{id:rows.length+1,role:clean(role,80),allowed,min:grade(min),deadline,applications:[]}];
}
export function reasons(d,p,date){
 const problems=[];
 if(day(date)>day(d.deadline))problems.push('Closed');
 if(!d.allowed.includes(p.branch))problems.push('Branch mismatch');
 if(p.gpa<d.min)problems.push('CGPA below cutoff');
 return problems;
}
export function current(d,p){
 return d.applications.find(a=>a.name.toLowerCase()===p.name.toLowerCase());
}
export function update(rows,id,p,date,action){
 const d=rows.find(r=>r.id===id);
 check(d,'Unknown drive.');
 const old=current(d,p);
 let applications;
 if(!old){
  const why=reasons(d,p,date);
  check(action==='Apply'&&!why.length,why.join(', ')||'Apply first.');
  applications=[...d.applications,{...p,date,status:'Applied'}];
 }else{
  const valid={Applied:['Shortlist','Withdraw','Reject'],Shortlisted:['Offer','Reject','Withdraw']};
  check(valid[old.status]?.includes(action),'Invalid application change.');
  applications=d.applications.map(a=>a===old?{...a,status:{Withdraw:'Withdrawn',Shortlist:'Shortlisted',Offer:'Offered',Reject:'Rejected'}[action]}:a);
 }
 return rows.map(r=>r===d?{...r,applications}:r);
}
