import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const [i,r,h]=numbers(input,3);if(i<0||!Number.isInteger(i)||r<0||h<0)throw Error("Invalid usage");return {instanceHours:i*h,estimatedCost:round(i*r*h)};
}
