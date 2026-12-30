export const sample={job:'DevOps engineer building Python automation and Docker containers. Linux, Git, Kubernetes, Jenkins and AWS are required.',skills:'Python, Docker, Linux, Git, Kubernetes, Jenkins, AWS',data:`Education
B.Tech Computer Science
Skills
Python, Git and Linux
Projects
Built a Docker pipeline that reduced test time by 28%.
Automated deployment checks with Python.`,draft:''};
function terms(text){
 return text.toLowerCase().match(/[a-z0-9]+(?:[+#]+|\.[a-z0-9]+)?/g)||[];
}
export function analyse({data,job,skills,draft=''}){
 const keys=[...new Set(skills.split(',').map(s=>s.trim().toLowerCase()).filter(Boolean))];
 if(!keys.length||keys.length>60||keys.some(k=>!terms(k).length||k.length>60))throw Error('List 1–60 skills, separated by commas.');
 const docs=[job,data,...(draft.trim()?[draft]:[])].map(s=>{
  const words=terms(s);
  if(words.length<5||s.length>40000)throw Error('Enter at least five English words per document, up to 40,000 characters.');
  const counts=new Map();
  for(const w of words)counts.set(w,(counts.get(w)||0)+1);
  return counts;
 });
 // Fix weights using the role and original so editing a draft cannot change the original score.
 const vocab=new Set(docs.flatMap(m=>[...m.keys()]));
 function vector(m){
  let norm=0;
  const v=new Map();
  for(const t of vocab){
   const df=Number(docs[0].has(t))+Number(docs[1].has(t));
   const w=m.has(t)?(1+Math.log(m.get(t)))*(1+Math.log(3/(1+df))):0;
   v.set(t,w);norm+=w*w;
  }
  return {v,norm:Math.sqrt(norm)};
 }
 const target=vector(docs[0]);
 return docs.slice(1).map((m,i)=>{
  const text=i?draft:data,vec=vector(m);
  const similarity=[...vocab].reduce((s,t)=>s+vec.v.get(t)*target.v.get(t),0)/(vec.norm*target.norm);
  const lines=text.split(/\r?\n/);
  const evidence=keys.map(skill=>[skill,lines.find(line=>(' '+terms(line).join(' ')+' ').includes(' '+terms(skill).join(' ')+' '))||'']);
  const missing=evidence.filter(e=>!e[1]).map(e=>e[0]);
  const sections=['education','skills','projects|experience'].filter(re=>new RegExp('\\b('+re+')\\b','i').test(text)).length;
  const measured=lines.filter(s=>/\b(built|improved|reduced|created|automated|developed|managed|increased|deployed)\b/i.test(s)&&/\d/.test(s)).length;
  const score=Math.round(60*(1-missing.length/keys.length)+25*similarity+3*sections+6*Math.min(1,measured));
  return {score,similarity,evidence,missing,sections,measured};
 });
}
