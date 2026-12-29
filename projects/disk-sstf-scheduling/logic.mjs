import {numbers,lines,round} from "../../assets/helpers.mjs";
// Simulate shortest-seek-time-first disk scheduling.
export function run(input){
const [s,r]=lines(input);let head=Number(s);if(!r||!Number.isInteger(head)||head<0)throw Error("Invalid head");let a=numbers(r);if(a.some(x=>x<0||!Number.isInteger(x)))throw Error("Invalid track");let seek=0,order=[];while(a.length){let i=a.reduce((best,x,j)=>Math.abs(x-head)<Math.abs(a[best]-head)?j:best,0);const [next]=a.splice(i,1);seek+=Math.abs(next-head);head=next;order.push(next)}return {order,seek};
}
