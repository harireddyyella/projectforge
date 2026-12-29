import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const counts={INFO:0,WARN:0,ERROR:0,DEBUG:0,OTHER:0};for(const l of lines(input)){const level=l.split(/\s+/)[0];counts[Object.hasOwn(counts,level)&&level!=="OTHER"?level:"OTHER"]++}return counts;
}
