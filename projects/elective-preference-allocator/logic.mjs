import {numbers,lines,round} from "../../assets/helpers.mjs";
// Simulate first-come first-served elective allocation for fictional students; not actual college policy.
export function run(input){
const [c,...rows]=lines(input);const seats=new Map(c.split(",").map(x=>{const [k,v]=x.split(":");if(!k||!Number.isInteger(+v)||+v<0)throw Error("Invalid capacity");return[k,+v]}));if(!rows.length)throw Error("Add preferences");return rows.map(r=>{const [student,...prefs]=r.split(",");if(!student||!prefs.length)throw Error("Invalid preferences");const elective=prefs.find(x=>(seats.get(x)||0)>0)||null;if(elective)seats.set(elective,seats.get(elective)-1);return {student,elective}});
}
