import {numbers,lines,round} from "../../assets/helpers.mjs";
// Compute sequential pipeline latency and identify longest step.
export function run(input){
const a=lines(input).map(r=>{const [stage,s]=r.split(",");if(!stage||!s||!Number.isFinite(+s)||+s<0)throw Error("Invalid stage");return {stage,seconds:+s}});return {totalSeconds:a.reduce((s,x)=>s+x.seconds,0),bottleneck:a.reduce((x,y)=>x.seconds>=y.seconds?x:y).stage};
}
