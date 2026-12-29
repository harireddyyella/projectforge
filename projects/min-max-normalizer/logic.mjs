import {numbers,lines,round} from "../../assets/helpers.mjs";
// Scale numeric features to the range zero to one.
export function run(input){
const a=numbers(input),min=Math.min(...a),max=Math.max(...a);return {normalized:a.map(x=>max===min?0:round((x-min)/(max-min)))};
}
