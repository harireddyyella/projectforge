import {numbers,lines,round} from "../../assets/helpers.mjs";
// Find the minimum number of unlimited coins needed for an amount.
export function run(input){
const [s,c]=lines(input);const n=Number(s);if(!c||!Number.isInteger(n)||n<0||n>10000)throw Error("Invalid amount");const a=numbers(c);if(a.some(x=>!Number.isInteger(x)||x<=0))throw Error("Positive integer coins required");let d=Array(n+1).fill(Infinity);d[0]=0;for(let i=1;i<=n;i++)for(const x of a)if(x<=i)d[i]=Math.min(d[i],d[i-x]+1);return {minimum:Number.isFinite(d[n])?d[n]:null};
}
