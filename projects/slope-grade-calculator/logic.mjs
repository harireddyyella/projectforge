import {numbers,lines,round} from "../../assets/helpers.mjs";
// Calculate slope percent and angle from vertical rise and horizontal run.
export function run(input){
const [r,d]=numbers(input,2);if(d<=0)throw Error("Run must be positive");return {gradePercent:round(r/d*100),angleDeg:round(Math.atan(r/d)*180/Math.PI)};
}
