import {numbers,lines,round} from "../../assets/helpers.mjs";
// Calculate maximum theoretical heat engine efficiency from absolute temperatures.
export function run(input){
const [h,c]=numbers(input,2);if(c<=0||h<=c)throw Error("Hot temperature must exceed cold");return {maxEfficiencyPercent:round((1-c/h)*100)};
}
