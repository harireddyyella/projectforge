import {numbers,lines,round} from "../../assets/helpers.mjs";
// Compute theoretical linear thermal expansion from sample material parameters.
export function run(input){
const [l,a,t]=numbers(input,3);if(l<=0||a<0)throw Error("Invalid material");return {changeMm:round(l*a*t*1000),finalLengthMm:round(l*(1+a*t)*1000)};
}
