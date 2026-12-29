import {numbers,lines,round} from "../../assets/helpers.mjs";
// Compute conversion rates from application stages.
export function run(input){
const a=numbers(input,4);if(a[0]<=0||a.some((x,i)=>x<0||!Number.isInteger(x)||(i>0&&x>a[i-1])))throw Error("Invalid funnel");return {shortlistRate:round(a[1]/a[0]*100),interviewRate:a[1]?round(a[2]/a[1]*100):0,offerRate:round(a[3]/a[0]*100)};
}
