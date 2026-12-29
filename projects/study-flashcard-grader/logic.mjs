import {numbers,lines,round} from "../../assets/helpers.mjs";
// Check short-answer flashcards against learner-provided answers.
export function run(input){
return lines(input).map(r=>{const [q,e,a]=r.split(";").map(x=>x.trim().toLowerCase());if(!q||!e||a===undefined)throw Error("Enter three fields");return {question:q,correct:e===a}});
}
