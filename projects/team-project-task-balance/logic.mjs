import {numbers,lines,round} from "../../assets/helpers.mjs";
// Assign estimated tasks greedily to the least-loaded teammate.
export function run(input){
const [names,...tasks]=lines(input);const team=names.split(",").map(name=>({name,hours:0,tasks:[]}));if(team.some(x=>!x.name)||!tasks.length)throw Error("Need team and tasks");for(const t of tasks){const [task,d]=t.split(",");const h=Number(d);if(!task||!Number.isFinite(h)||h<=0)throw Error("Invalid task");const member=team.reduce((a,b)=>a.hours<=b.hours?a:b);member.hours+=h;member.tasks.push(task)}return team;
}
