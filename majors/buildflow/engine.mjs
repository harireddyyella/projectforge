export const sample={workers:2,mode:'critical',failure:'',data:`checkout,1,-
lint,3,checkout
compile,7,checkout
docs,5,checkout
test,6,compile
package,3,test lint
publish,2,package docs`};
export function analyse({workers,mode,failure='',data}){
 workers=Number(workers);failure=failure.trim();
 if(!Number.isInteger(workers)||workers<1||workers>16||!['listed','critical'].includes(mode))throw Error('Check runner count and strategy.');
 const jobs=new Map();
 for(const line of data.trim().split(/\r?\n/)){
   const [id,duration,list,...extra]=line.split(',').map(x=>x.trim()),minutes=Number(duration);
   if(!/^[\w-]{1,32}$/.test(id)||id==='-'||jobs.has(id)||!list||extra.length||!Number.isInteger(minutes)||minutes<1||minutes>1440)throw Error('Use unique names and whole minutes between 1 and 1440. Check '+line.slice(0,35));
   jobs.set(id,{id,minutes,needs:list==='-'?[]:[...new Set(list.split(/\s+/))],next:[]});
 }
 if(jobs.size>100||failure&&!jobs.has(failure))throw Error('Check the failed job name and limit input to 100 jobs.');
 const all=[...jobs.values()];
 for(const job of all)for(const dep of job.needs){
   if(!jobs.has(dep))throw Error('Missing prerequisite '+dep);
   jobs.get(dep).next.push(job);
 }
 function visit(job){
   if(job.cost)return job.cost;
   if(job.active)throw Error('Dependency cycle at '+job.id);
   job.active=true;
   job.cost=job.minutes+Math.max(0,...job.next.map(visit));
   job.active=false;
   return job.cost;
 }
 all.forEach(visit);
 const chain=[];
 let cur=all.slice().sort((a,b)=>b.cost-a.cost)[0];
 while(cur){chain.push(cur.id);cur=cur.next.find(n=>n.cost===cur.cost-cur.minutes)}
 function schedule(n,fail){
   const pending=new Set(all),slots=Array(n).fill(0),done=new Map();
   let time=0;
   while(pending.size){
     let ready=[...pending].filter(j=>j.needs.every(k=>done.has(k)&&done.get(k).end<=time));
     if(mode==='critical')ready.sort((a,b)=>b.cost-a.cost);
     let moved=false;
     for(const j of ready){
       const blocked=j.needs.some(k=>done.get(k).status!=='Passed');
       const slot=slots.findIndex(t=>t<=time);
       if(!blocked&&slot<0)continue;
       const end=blocked?time:time+j.minutes;
       done.set(j.id,{id:j.id,start:time,end,runner:blocked?'—':slot+1,status:blocked?'Blocked':j.id===fail?'Failed':'Passed'});
       if(!blocked)slots[slot]=end;
       pending.delete(j);moved=true;
     }
     if(!moved){
       time=Math.min(...slots.filter(t=>t>time));
       if(!Number.isFinite(time))throw Error('Unable to schedule remaining jobs.');
     }
   }
   const rows=[...done.values()],duration=Math.max(...slots);
   return {rows,duration,util:rows.reduce((s,r)=>s+r.end-r.start,0)/(duration*n)};
 }
 return {...schedule(workers,failure),chain,critical:jobs.get(chain[0]).cost,baseline:Array.from({length:Math.max(workers,6)},(_,i)=>schedule(i+1,'').duration)};
}
