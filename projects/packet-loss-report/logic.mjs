import {numbers,lines,round} from "../../assets/helpers.mjs";
// Calculate delivered packets and loss percentage from simulated sequence IDs.
export function run(input){
const [s,r]=lines(input);const n=Number(s);if(!Number.isInteger(n)||n<1||n>100000||!r)throw Error("Invalid packets");const ids=numbers(r);if(ids.some(x=>!Number.isInteger(x)||x<1||x>n))throw Error("Invalid sequence");const got=new Set(ids);return {lost:Array.from({length:n},(_,i)=>i+1).filter(x=>!got.has(x)),lossPercent:round((n-got.size)/n*100),duplicates:ids.length-got.size};
}
