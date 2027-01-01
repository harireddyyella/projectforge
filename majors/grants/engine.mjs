
export function seed(day){
 return {profile:{branch:'CSE',year:4,marks:81},awards:[
 {name:'Sample · Computing Fellowship',branch:'CSE',year:4,marks:75,amount:15000,due:day(12),docs:['Transcript','Project summary']},
 {name:'Sample · Open Innovation',branch:'ANY',year:0,marks:65,amount:8000,due:day(7),docs:['Project summary','Enrolment proof']},
 {name:'Sample · Robotics Award',branch:'ECE',year:3,marks:80,amount:12500,due:day(21),docs:['Transcript']},
 {name:'Sample · Merit Fund',branch:'ANY',year:0,marks:90,amount:20000,due:day(-2),docs:['Transcript','Reference']}
 ].map((a,i)=>({...a,id:i+1,done:[],saved:false,submitted:false}))};
}
function profile(a,award){
 const branch=a.branch.trim().toUpperCase(),year=Number(a.year),marks=Number(a.marks);
 if(!/^[A-Z0-9-]{2,15}$/.test(branch)||!award&&branch==='ANY'||!String(a.year).trim()||!Number.isInteger(year)||year<(award?0:1)||year>4||!String(a.marks).trim()||!(marks>=0&&marks<=100))throw Error('Check branch, year and marks from 0 to 100.');
 return {branch,year,marks};
}
export function assess(a,p,today){
 const reasons=[];
 if(a.due<today)reasons.push('Deadline passed');
 if(a.branch!=='ANY'&&a.branch!==p.branch)reasons.push('Branch '+a.branch);
 if(a.year&&a.year!==p.year)reasons.push('Year '+a.year);
 if(a.marks>p.marks)reasons.push('Minimum '+a.marks+'%');
 return reasons;
}
export function update(state,a,today){
 const s=structuredClone(state);
 if(a.kind==='profile')s.profile=profile(a,false);
 else if(a.kind==='add'){
  const name=a.name.trim(),amount=Number(a.amount),due=a.due,docs=a.docs.split(',').map(x=>x.trim()).filter(Boolean);
  if(!name||name.length>80||s.awards.some(r=>r.name.toLowerCase()===name.toLowerCase()))throw Error('Choose a unique award name.');
  if(!Number.isInteger(amount)||amount<1||amount>10000000||!/^\d{4}-\d\d-\d\d$/.test(due)||!Number.isFinite(Date.parse(due))||new Date(due).toISOString().slice(0,10)!==due)throw Error('Check amount and deadline.');
  if(!docs.length||docs.length>10||new Set(docs).size!==docs.length||docs.some(d=>d.length>60))throw Error('List 1–10 distinct document names.');
  s.awards.push({id:s.awards.length+1,name,amount,due,docs,...profile(a,true),saved:false,done:[],submitted:false});
 }else{
  const x=s.awards.find(r=>r.id===a.id);
  if(!x)throw Error('Unknown listing.');
  if(a.kind==='save')x.saved=a.value;
  else if(a.kind==='doc'){
   if(x.submitted||!x.docs.includes(a.doc))throw Error('Check application status.');
   x.done=x.done.filter(d=>d!==a.doc);if(a.value)x.done.push(a.doc);
  }else if(a.kind==='submit'){
   if(a.value&&(assess(x,s.profile,today).length||x.docs.length!==x.done.length))throw Error('Check criteria and complete the document list first.');
   x.submitted=a.value;if(a.value)x.saved=true;
  }else throw Error('Unknown change.');
 }
 return s;
}