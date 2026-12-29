import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
let c=0,s=0;for(const row of lines(input)){const [a,b]=numbers(row,2);if(a<=0||b<0||b>10)throw Error("Credits positive, points 0–10");c+=a;s+=a*b}return {credits:c,sgpa:round(s/c)};
}
