import {numbers,lines,round} from "../../assets/helpers.mjs";
// Group sample values into equal-width bins including negative values.
export function run(input){
const [s,r]=lines(input);const w=Number(s);if(!r||!Number.isFinite(w)||w<=0)throw Error("Invalid width");const map=new Map();for(const x of numbers(r)){const b=Math.floor(x/w)*w;map.set(b,(map.get(b)||0)+1)}return [...map].sort((a,b)=>a[0]-b[0]).map(([start,count])=>({start,end:round(start+w),count}));
}
