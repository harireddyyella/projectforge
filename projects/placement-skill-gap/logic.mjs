import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const [have,need]=lines(input);if(!need)throw Error("Enter two lines");const clean=s=>[...new Set(s.toLowerCase().split(",").map(x=>x.trim()).filter(Boolean))];const a=clean(have),b=clean(need);if(!b.length)throw Error("Enter requirements");return {matched:b.filter(x=>a.includes(x)),missing:b.filter(x=>!a.includes(x)),coverage:round(b.filter(x=>a.includes(x)).length/b.length*100)};
}
