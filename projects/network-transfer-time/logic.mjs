import {numbers,lines,round} from "../../assets/helpers.mjs";
// Estimate theoretical transfer time without protocol overhead.
export function run(input){
const [m,b]=numbers(input,2);if(m<0||b<=0)throw Error("Invalid size or bandwidth");return {seconds:round(m*8/b)};
}
