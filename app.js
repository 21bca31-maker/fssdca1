import { BasicSlot, FastChargingSlot } from "./ChargingModule";
let c1 = new BasicSlot(101, 2535, 'Normal');
let c2 = new BasicSlot(101, 2535, 'Normal');
let c3 = new BasicSlot(101, 2535, 'Normal');
let c4 = new FastChargingSlot(101, 2535, 'Normal', 120);
let c5 = new BasicSlot(101, 2535, 'Normal');
const slots = [c1, c2, c3, c4, c5];
function calculateTotalSlots(Arr) {
    return Arr.length;
}
console.log(c1.getSummary());
console.log(c2.getSummary());
console.log(c3.getSummary());
console.log(c4.getSummary());
console.log(c5.getSummary());
console.log(calculateTotalSlots(slots));
