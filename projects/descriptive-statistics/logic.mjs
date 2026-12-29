import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const a=numbers(input).sort((a,b)=>a-b);const mean=a.reduce((s,x)=>s+x,0)/a.length;const mid=Math.floor(a.length/2);return {mean:round(mean),median:a.length%2?a[mid]:round((a[mid-1]+a[mid])/2),min:a[0],max:a[a.length-1],stdDev:round(Math.sqrt(a.reduce((s,x)=>s+(x-mean)**2,0)/a.length))};
}
