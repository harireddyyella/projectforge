import {numbers,lines,round} from "../../assets/helpers.mjs";
// Find missing lab experiments from a checklist.
export function run(input){
const [r,c]=lines(input);if(!c)throw Error("Enter two lists");const set=s=>[...new Set(s.split(",").map(x=>x.trim()).filter(Boolean))];const all=set(r),done=set(c);if(!all.length)throw Error("Empty checklist");return {missing:all.filter(x=>!done.includes(x)),completed:all.filter(x=>done.includes(x)).length};
}
