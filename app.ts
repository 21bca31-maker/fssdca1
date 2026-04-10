import { BasicSlot, FastChargingSlot } from "./ChargingModule";

let c1 = new BasicSlot(101, "2535", "Normal");
let c2 = new BasicSlot(102, "2536", "Normal");
let c3 = new BasicSlot(103, "2537", "Normal");
let c4 = new FastChargingSlot(104, "2538", "Fast", 120);
let c5 = new BasicSlot(105, "2539", "Normal");

const slots = [c1, c2, c3, c4, c5];

function calculateTotalSlots(arr: any[]): number {
  return arr.length;
}

console.log(c1.getSummary());
console.log(c2.getSummary());
console.log(c3.getSummary());
console.log(c4.getSummary());
console.log(c5.getSummary());

console.log(calculateTotalSlots(slots));
