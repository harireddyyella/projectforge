import {numbers,lines,round} from "../../assets/helpers.mjs";
// Evaluate an allowlist for fictional role-based access control.
export function run(input){
const {permissions,role,action}=JSON.parse(input);if(!permissions||typeof role!=="string"||typeof action!=="string")throw Error("Invalid policy");return {allowed:Object.hasOwn(permissions,role)&&Array.isArray(permissions[role])&&permissions[role].includes(action)};
}
