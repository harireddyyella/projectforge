import {numbers,lines,round} from "../../assets/helpers.mjs";
// Allocate fictional roll numbers across rooms in capacity order.
export function run(input){
const [cap,row]=lines(input);const n=Number(cap);if(!Number.isInteger(n)||n<1||!row)throw Error("Invalid capacity or roster");const ids=row.split(",").map(x=>x.trim());if(ids.some(x=>!x)||new Set(ids).size!==ids.length)throw Error("Unique IDs required");return ids.map((student,i)=>({student,room:Math.floor(i/n)+1,seat:i%n+1}));
}
