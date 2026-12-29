import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const checks={length:input.length>=12,upper:/[A-Z]/.test(input),lower:/[a-z]/.test(input),digit:/\d/.test(input),symbol:/[^a-zA-Z0-9]/.test(input)};return {checks,score:Object.values(checks).filter(Boolean).length,advice:"Prefer long, unique, randomly generated passwords."};
}
