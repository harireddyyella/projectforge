import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const [tp,fp,fn,tn]=numbers(input,4);if([tp,fp,fn,tn].some(n=>n<0||!Number.isInteger(n))||!(tp+fp+fn+tn))throw Error("Enter nonnegative counts");const div=(a,b)=>b?a/b:0;return {accuracy:round(div(tp+tn,tp+fp+fn+tn)),precision:round(div(tp,tp+fp)),recall:round(div(tp,tp+fn)),f1:round(div(2*tp,2*tp+fp+fn))};
}
