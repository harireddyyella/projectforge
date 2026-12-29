import {numbers,lines,round} from "../../assets/helpers.mjs";
// Simulate a single counter using arrival times and service durations in minutes.
export function run(input){
let end=0,last=0;return lines(input).map((r,i)=>{const [a,s]=numbers(r,2);if(a<last||s<=0)throw Error("Invalid time");last=a;const start=Math.max(a,end);end=start+s;return {customer:i+1,wait:round(start-a),finish:round(end)}});
}
