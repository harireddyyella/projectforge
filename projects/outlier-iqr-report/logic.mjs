import {numbers,lines,round} from "../../assets/helpers.mjs";
// Identify outliers using median-of-halves interquartile range.
export function run(input){
const a=numbers(input).sort((a,b)=>a-b);if(a.length<4)throw Error("Need at least four values");const med=x=>x.length%2?x[x.length>>1]:(x[x.length/2-1]+x[x.length/2])/2;const q1=med(a.slice(0,a.length>>1)),q3=med(a.slice(Math.ceil(a.length/2))),iqr=q3-q1;return {q1,q3,outliers:a.filter(x=>x<q1-1.5*iqr||x>q3+1.5*iqr)};
}
