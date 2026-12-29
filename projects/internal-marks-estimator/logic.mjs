import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const [e,m,t]=numbers(input,3);if(e<0||m<0||t<0)throw Error("Marks cannot be negative");return {required:Math.max(0,t-e),possible:t-e<=m};
}
