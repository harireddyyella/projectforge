import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const [h,...rows]=lines(input);const hours=Number(h);if(!Number.isFinite(hours)||hours<=0||!rows.length)throw Error("Provide positive hours and subjects");const a=rows.map(l=>{const [subject,w]=l.split(",");const weight=Number(w);if(!subject||!Number.isFinite(weight)||weight<=0)throw Error("Invalid weight");return {subject,weight}});const sum=a.reduce((s,x)=>s+x.weight,0);return a.map(x=>({subject:x.subject,hours:round(hours*x.weight/sum)}));
}
