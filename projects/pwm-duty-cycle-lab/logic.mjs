import {numbers,lines,round} from "../../assets/helpers.mjs";
// Compute PWM period and pulse width in milliseconds for ideal signals.
export function run(input){
const [f,d]=numbers(input,2);if(f<=0||d<0||d>100)throw Error("Invalid PWM");return {periodMs:round(1000/f),onMs:round(1000/f*d/100),offMs:round(1000/f*(1-d/100))};
}
