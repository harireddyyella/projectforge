import {numbers,lines,round} from "../../assets/helpers.mjs";
// Calculate ideal transformer secondary voltage from turns ratio; theoretical only.
export function run(input){
const [v,p,s]=numbers(input,3);if(v<0||p<=0||s<=0)throw Error("Invalid turns");return {secondaryVolts:round(v*s/p),turnsRatio:round(s/p)};
}
