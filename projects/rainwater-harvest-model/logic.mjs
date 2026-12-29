import {numbers,lines,round} from "../../assets/helpers.mjs";
// Compute theoretical roof runoff for a sample rainfall event.
export function run(input){
const [a,r,c]=numbers(input,3);if(a<0||r<0||c<0||c>1)throw Error("Invalid runoff inputs");return {estimatedLitres:round(a*r*c)};
}
