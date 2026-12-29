import {numbers,lines,round} from "../../assets/helpers.mjs";
// Replace nulls in a numeric JSON array with the observed mean.
export function run(input){
const a=JSON.parse(input);if(!Array.isArray(a)||a.some(x=>x!==null&&!Number.isFinite(x)))throw Error("Invalid array");const v=a.filter(x=>x!==null);if(!v.length)throw Error("No observed data");const mean=round(v.reduce((s,x)=>s+x,0)/v.length);return {mean,values:a.map(x=>x===null?mean:x)};
}
