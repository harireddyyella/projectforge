import {numbers,lines,round} from "../../assets/helpers.mjs";
// Forecast the next point by averaging the most recent window.
export function run(input){
const [s,r]=lines(input);const n=Number(s);if(!r||!Number.isInteger(n)||n<1)throw Error("Invalid window");const a=numbers(r);if(n>a.length)throw Error("Window exceeds history");return {forecast:round(a.slice(-n).reduce((s,x)=>s+x,0)/n)};
}
