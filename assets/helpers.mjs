export function numbers(input,n){const parts=input.split(',').map(x=>x.trim());if(!parts.length||parts.some(x=>!x||!Number.isFinite(Number(x)))||(n!==undefined&&parts.length!==n))throw Error('Enter valid comma-separated numbers');return parts.map(Number)}
export function lines(input){const a=input.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);if(!a.length)throw Error('Enter some input');return a}
export const round=n=>Math.round((n+Number.EPSILON)*100)/100;
