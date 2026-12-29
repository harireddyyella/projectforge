import {numbers,lines,round} from "../../assets/helpers.mjs";
// Simulate CPU scheduling of jobs all arriving at time zero.
export function run(input){
const [q,...rows]=lines(input);const quantum=Number(q);if(!Number.isFinite(quantum)||quantum<=0||!rows.length)throw Error("Invalid quantum");const jobs=rows.map(r=>{const [name,b]=r.split(",");const burst=Number(b);if(!name||!Number.isFinite(burst)||burst<=0)throw Error("Invalid job");return {name,burst,left:burst}});if(jobs.reduce((s,j)=>s+Math.ceil(j.burst/quantum),0)>10000)throw Error("Too many slices");let clock=0;const result=[];while(jobs.some(j=>j.left>0))for(const j of jobs)if(j.left>0){const run=Math.min(j.left,quantum);clock+=run;j.left-=run;if(j.left<=0)result.push({job:j.name,finish:round(clock),waiting:round(clock-j.burst)})}return result;
}
