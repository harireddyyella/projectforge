import {numbers,lines,round} from "../../assets/helpers.mjs";
// Flag synthetic readings above a learner-specified threshold.
export function run(input){
const [s,r]=lines(input);const t=Number(s);if(!r||!Number.isFinite(t))throw Error("Invalid threshold");return numbers(r).map((value,i)=>({sample:i+1,value,alert:value>t}));
}
