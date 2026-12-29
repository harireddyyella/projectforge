import {numbers,lines,round} from "../../assets/helpers.mjs";
// Calculate ideal simply-supported beam reactions for one point load; classroom use only.
export function run(input){
const [l,p,x]=numbers(input,3);if(l<=0||p<0||x<0||x>l)throw Error("Invalid beam input");return {leftKN:round(p*(l-x)/l),rightKN:round(p*x/l)};
}
