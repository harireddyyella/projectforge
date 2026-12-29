import {numbers,lines,round} from "../../assets/helpers.mjs";
// Plan a simplified batch replacement of replicas while tracking minimum availability.
export function run(input){
const [n,b]=numbers(input,2);if(!Number.isInteger(n)||!Number.isInteger(b)||n<1||b<1||b>n||n>10000)throw Error("Invalid replicas");const batches=[];for(let left=n;left>0;left-=b)batches.push(Math.min(left,b));return {batches,minAvailable:n-Math.min(n,b)};
}
