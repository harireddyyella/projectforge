import {numbers,lines,round} from "../../assets/helpers.mjs";
// Check whether a simulated resource-allocation state has a safe completion sequence.
export function run(input){
const {available,allocation,max}=JSON.parse(input);if(!Array.isArray(available)||!available.length||!Array.isArray(allocation)||!Array.isArray(max)||allocation.length!==max.length||![available,...allocation,...max].every(r=>Array.isArray(r)&&r.length===available.length&&r.every(x=>Number.isInteger(x)&&x>=0))||allocation.some((r,i)=>r.some((x,j)=>x>max[i][j])))throw Error("Invalid resources");const work=[...available],done=new Set(),order=[];let change=true;while(change){change=false;for(let i=0;i<max.length;i++)if(!done.has(i)&&max[i].every((x,j)=>x-allocation[i][j]<=work[j])){done.add(i);order.push(i);allocation[i].forEach((x,j)=>work[j]+=x);change=true}}return {safe:done.size===max.length,order};
}
