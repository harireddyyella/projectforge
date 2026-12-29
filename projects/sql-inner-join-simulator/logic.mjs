import {numbers,lines,round} from "../../assets/helpers.mjs";
// Join two JSON row arrays on id to understand relational joins.
export function run(input){
const {left,right}=JSON.parse(input);if(!Array.isArray(left)||!Array.isArray(right)||[...left,...right].some(x=>!x||typeof x!=="object"||!Object.hasOwn(x,"id")))throw Error("Rows require id");return left.flatMap(a=>right.filter(b=>a.id===b.id).map(b=>({left:a,right:b})));
}
