import {numbers,lines,round} from "../../assets/helpers.mjs";
// Compare a monthly campus bus pass against pay-per-ride costs.
export function run(input){
const [p,r,n]=numbers(input,3);if(p<0||r<=0||n<0||!Number.isInteger(n))throw Error("Invalid fare");return {payPerRide:round(r*n),passCost:p,breakEvenRides:Math.ceil(p/r),passSavings:round(r*n-p)};
}
