import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const [a,b]=lines(input);if(!b)throw Error("Enter two documents");const tok=s=>new Set(s.toLowerCase().match(/\p{L}+/gu)||[]);const x=tok(a),y=tok(b),u=new Set([...x,...y]);if(!u.size)throw Error("Enter words");return {similarity:round([...x].filter(t=>y.has(t)).length/u.size*100)};
}
