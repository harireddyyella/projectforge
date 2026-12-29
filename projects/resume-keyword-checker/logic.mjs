import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const [resume,keywords]=lines(input);if(!keywords)throw Error("Enter resume and keywords");const tokens=new Set(resume.toLowerCase().match(/[a-z0-9+#.]+/g)||[]);const k=[...new Set(keywords.toLowerCase().split(",").map(x=>x.trim()).filter(Boolean))];return {present:k.filter(x=>tokens.has(x)),missing:k.filter(x=>!tokens.has(x))};
}
