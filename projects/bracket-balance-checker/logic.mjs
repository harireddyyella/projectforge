import {numbers,lines,round} from "../../assets/helpers.mjs";
// Use a stack to validate bracket nesting in a simple expression.
export function run(input){
if(!input.trim())throw Error("Enter expression");const stack=[],pairs={")":"(","]":"[","}":"{"};for(const c of input){if("([{".includes(c))stack.push(c);else if(c in pairs&&stack.pop()!==pairs[c])return {balanced:false}}return {balanced:stack.length===0};
}
