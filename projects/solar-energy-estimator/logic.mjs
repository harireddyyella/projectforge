import {numbers,lines,round} from "../../assets/helpers.mjs";
// Estimate daily idealized solar generation from assumed sun hours and derating.
export function run(input){
const [k,h,e]=numbers(input,3);if(k<0||h<0||h>24||e<0||e>1)throw Error("Invalid assumptions");return {dailyKWh:round(k*h*e)};
}
