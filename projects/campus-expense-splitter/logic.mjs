import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const a=lines(input).map(l=>{const [name,raw]=l.split(",");const paid=Number(raw);if(!name||!raw||!Number.isFinite(paid)||paid<0)throw Error("Invalid payment");return{name,paid}});const share=a.reduce((s,x)=>s+x.paid,0)/a.length;return {share:round(share),balances:a.map(x=>({name:x.name,balance:round(x.paid-share)}))};
}
