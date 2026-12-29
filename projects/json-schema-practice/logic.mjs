import {numbers,lines,round} from "../../assets/helpers.mjs";
// Check required fields and primitive types in sample API records.
export function run(input){
const {fields,record}=JSON.parse(input);if(!fields||!record||typeof fields!=="object"||typeof record!=="object")throw Error("Invalid objects");const errors=[];for(const [k,t] of Object.entries(fields)){if(!Object.hasOwn(record,k))errors.push(k+": missing");else if(typeof record[k]!==t)errors.push(k+": expected "+t)}return {valid:!errors.length,errors};
}
