import {numbers,lines,round} from "../../assets/helpers.mjs";
// Calculate nearest-rank p50, p95 and p99 latency from sample observations.
export function run(input){
const a=numbers(input).sort((a,b)=>a-b);if(a.some(x=>x<0))throw Error("Invalid latency");const p=q=>a[Math.ceil(q*a.length)-1];return {p50:p(.5),p95:p(.95),p99:p(.99)};
}
