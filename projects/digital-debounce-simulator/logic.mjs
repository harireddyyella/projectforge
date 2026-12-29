import {numbers,lines,round} from "../../assets/helpers.mjs";
// Count stable transitions after a fixed number of identical binary samples.
export function run(input){
const [s,r]=lines(input);const n=Number(s);if(!r||!Number.isInteger(n)||n<1)throw Error("Invalid count");const a=numbers(r);if(a.some(x=>x!==0&&x!==1))throw Error("Binary only");let state=a[0],candidate=state,count=0;const transitions=[];for(let i=0;i<a.length;i++){const v=a[i];if(v!==candidate){candidate=v;count=1}else count++;if(count>=n&&candidate!==state){state=candidate;transitions.push({sample:i+1,state})}}return {transitions};
}
