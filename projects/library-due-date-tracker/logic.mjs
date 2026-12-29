import {numbers,lines,round} from "../../assets/helpers.mjs";
// Calculate overdue days using an explicitly supplied date; no real fines.
export function run(input){
const [today,...rows]=lines(input);const date=x=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(x)||!Number.isFinite(Date.parse(x))||new Date(x).toISOString().slice(0,10)!==x)throw Error("Invalid date");return Date.parse(x)};const now=date(today);if(!rows.length)throw Error("Add books");return rows.map(r=>{const [book,due]=r.split(",");if(!book)throw Error("Missing book");return {book,overdueDays:Math.max(0,(now-date(due))/86400000)}});
}
