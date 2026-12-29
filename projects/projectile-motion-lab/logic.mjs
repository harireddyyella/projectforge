import {numbers,lines,round} from "../../assets/helpers.mjs";
// Model ideal projectile range, flight time and height on level ground.
export function run(input){
const [v,a]=numbers(input,2);if(v<0||a<0||a>90)throw Error("Invalid motion");const r=a*Math.PI/180,g=9.81;return {rangeM:round(v*v*Math.sin(2*r)/g),timeS:round(2*v*Math.sin(r)/g),heightM:round(v*v*Math.sin(r)**2/(2*g))};
}
