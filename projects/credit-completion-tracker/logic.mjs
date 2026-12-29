import {numbers,lines,round} from "../../assets/helpers.mjs";
// Track earned and remaining credits toward a degree.
export function run(input){
const [r,e]=numbers(input,2);if(r<=0||e<0)throw Error("Invalid credits");return {remaining:Math.max(0,r-e),completion:round(Math.min(100,e/r*100))};
}
