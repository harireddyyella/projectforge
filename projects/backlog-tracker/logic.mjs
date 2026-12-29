import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
let pending=[],cleared=[];for(const l of lines(input)){const [s,v]=l.split(",").map(x=>x.trim());if(!s||!["pending","cleared"].includes(v))throw Error("Use subject,pending or cleared");(v==="pending"?pending:cleared).push(s)}return {pending,cleared};
}
