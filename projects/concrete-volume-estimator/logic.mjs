import {numbers,lines,round} from "../../assets/helpers.mjs";
// Estimate rectangular slab volume and user-defined allowance; not a construction design.
export function run(input){
const [l,w,t,a]=numbers(input,4);if(l<=0||w<=0||t<=0||a<0)throw Error("Invalid dimensions");return {netCubicM:round(l*w*t),withAllowanceCubicM:round(l*w*t*(1+a/100))};
}
