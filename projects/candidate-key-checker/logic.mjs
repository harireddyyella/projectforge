import {numbers,lines,round} from "../../assets/helpers.mjs";
// Test whether chosen columns uniquely identify rows in a JSON relation.
export function run(input){
const {columns,rows}=JSON.parse(input);if(!Array.isArray(columns)||!columns.length||!Array.isArray(rows)||!rows.length||rows.some(r=>!r||columns.some(c=>!Object.hasOwn(r,c)||r[c]===null)))throw Error("Invalid key columns");const keys=rows.map(r=>JSON.stringify(columns.map(c=>r[c])));return {unique:new Set(keys).size===keys.length,duplicates:keys.length-new Set(keys).size};
}
