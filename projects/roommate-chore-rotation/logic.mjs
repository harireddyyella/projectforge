import {numbers,lines,round} from "../../assets/helpers.mjs";
// Create a round-robin weekly chore schedule.
export function run(input){
const [w,s]=lines(input);const n=Number(w);if(!Number.isInteger(n)||n<1||n>100||!s)throw Error("Use 1–100 weeks");const a=s.split(",").map(x=>x.trim());if(a.some(x=>!x))throw Error("Missing name");return Array.from({length:n},(_,i)=>({week:i+1,assigned:a[i%a.length]}));
}
