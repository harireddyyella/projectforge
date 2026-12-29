import {numbers, lines, round} from "../../assets/helpers.mjs";
export function run(input){
const [header,...rows]=lines(input);const columns=header.split(",");if(!rows.length)throw Error("Include data rows");let missing=0,invalid=0,duplicates=0;const seen=new Set();for(const l of rows){const cells=l.split(",");if(cells.length!==columns.length)invalid++;missing+=cells.filter(x=>!x.trim()).length;if(seen.has(l))duplicates++;seen.add(l)}return {rows:rows.length,missingCells:missing,wrongWidthRows:invalid,duplicateRows:duplicates};
}
