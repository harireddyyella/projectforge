import {numbers,lines,round} from "../../assets/helpers.mjs";
// Calculate equivalent resistance for ideal series and parallel networks.
export function run(input){
const [m,r]=lines(input);if(!r||!["series","parallel"].includes(m))throw Error("Invalid mode");const a=numbers(r);if(a.some(x=>x<=0))throw Error("Positive resistances required");return {ohms:round(m==="series"?a.reduce((s,x)=>s+x,0):1/a.reduce((s,x)=>s+1/x,0))};
}
