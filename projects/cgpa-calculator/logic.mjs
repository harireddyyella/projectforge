import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
let credit=0,total=0;for(const l of lines(input)){const [c,g]=numbers(l,2);if(c<=0||g<0||g>10)throw Error("Invalid credits or SGPA");credit+=c;total+=c*g}return {totalCredits:credit,cgpa:round(total/credit)};
}
