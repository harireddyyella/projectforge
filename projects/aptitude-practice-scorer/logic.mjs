import {numbers,lines,round} from "../../assets/helpers.mjs";
// Score a mock multiple-choice test with optional negative marks.
export function run(input){
const [c,w,s,p,n]=numbers(input,5);if([c,w,s].some(x=>!Number.isInteger(x)||x<0)||p<=0||n<0||c+w+s===0)throw Error("Invalid test counts");return {score:round(c*p-w*n),maximum:(c+w+s)*p,accuracy:c+w?round(c/(c+w)*100):0};
}
