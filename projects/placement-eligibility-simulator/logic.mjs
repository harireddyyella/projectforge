import {numbers,lines,round} from "../../assets/helpers.mjs";
// Practice evaluating fictional eligibility thresholds supplied by the learner; not a real hiring decision.
export function run(input){
const [g,b,m,l]=numbers(input,4);if(g<0||g>10||m<0||m>10||b<0||l<0||!Number.isInteger(b)||!Number.isInteger(l))throw Error("Invalid criteria");return {meetsCGPA:g>=m,meetsBacklogs:b<=l,eligible:g>=m&&b<=l};
}
