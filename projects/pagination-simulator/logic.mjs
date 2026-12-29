import {numbers,lines,round} from "../../assets/helpers.mjs";
// Calculate page count and visible record indices.
export function run(input){
const [t,s,p]=numbers(input,3);if([t,s,p].some(x=>!Number.isInteger(x))||t<0||s<1||p<1)throw Error("Invalid pagination");const pages=Math.ceil(t/s);if(p>Math.max(1,pages))throw Error("Page out of range");return {pages,start:t?(p-1)*s+1:0,end:Math.min(t,p*s)};
}
