import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const [b,...rows]=lines(input);const budget=Number(b);if(!Number.isFinite(budget)||budget<0||!rows.length)throw Error("Invalid budget");let spent=0;for(const l of rows){const [name,value]=l.split(",");const n=Number(value);if(!name||!value||!Number.isFinite(n)||n<0)throw Error("Invalid expense");spent+=n}return {spent:round(spent),remaining:round(budget-spent)};
}
