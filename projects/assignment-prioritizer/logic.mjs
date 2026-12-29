import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
return lines(input).map(l=>{const [task,date]=l.split(",").map(x=>x.trim());if(!task||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)throw Error("Invalid date");return{task,date}}).sort((a,b)=>a.date.localeCompare(b.date));
}
