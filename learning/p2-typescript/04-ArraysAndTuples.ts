// Bracket T[] arayas
let names : string[] = ["Sandeep","Hari","Ganesha"];
names.push("Kamala");
names.push("Sandeep")
names.pop();
console.log(names);
// Arrays as constant, infered array
let TASKSTATUS=["new","active","complete","assigned"]as const;
type status = typeof TASKSTATUS[number];
console.log("\n-----------------------------",TASKSTATUS)
//console.log(typeof status)

// 2. Define a Task object type

type Task = {
    id: number;
    title: string;
    status: status;
};


// 3. T[] — Typed array

const tasks: Task[] = [
    { id: 1, title: "Learn TypeScript", status: "active" },
    { id: 2, title: "Learn React", status: "new" },
    { id: 3, title: "Build REST API", status: "assigned" }
];
for(const t of tasks){
  console.log(`${t.id}  ${t.title} ${t.status}`)
}
console.log("\n===============================\n")
// tuples 

// 1. Named (labeled) tuple + optional element (?) + rest element (...string[])
// Labels help your editor show what each position means without changing runtime behavior.
type OrderEntry = [
  orderId: number,
  customer: string,
  total: number,
  couponCode?: string,
  ...items: string[]
];

// 2. Readonly tuple: stops accidental push(), pop(), or slot reassignment
type ReadonlyOrder = readonly [
  orderId: number,
  customer: string,
  total: number
];

// 3. Basic tuple creation with required, optional, and rest slots
const order1: OrderEntry = [
  101,
  "Aarav",
  450,
  "SAVE50",
  "Masala Dosa",
  "Filter Coffee"
];

// Valid tuple where the optional slot (and rest items) are left out
const order2: OrderEntry = [102, "Diya", 280];

// 4. Destructuring + rest capture + default value for the optional slot
const [id, customer, total, coupon = "NONE", ...items] = order1;
console.log("Order ID:", id);
console.log("Customer:", customer);
console.log("Total (INR):", total);
console.log("Coupon:", coupon);
console.log("Items:", items);

// 5. Updating a mutable tuple slot (must match that slot's type)
order2[2] = 310;
// order2[2] = "310"; // Type error: slot 2 only accepts number
console.log("Updated order2:", order2);

// 6. Readonly tuple safety (blocks push and index edits at compile time)
const lockedOrder: ReadonlyOrder = [103, "Kabir", 520];
// lockedOrder[2] = 600;   // Type error: cannot assign to read-only index '2'
// lockedOrder.push(999);  // Type error: 'push' does not exist on readonly tuple
console.log("Locked order:", lockedOrder);

// 7. Using `as const` to infer a readonly tuple of exact literal values
const orderStatus = ["PENDING", 200] as const;
type OrderStatus = typeof orderStatus; // readonly ["PENDING", 200]
console.log("Status tuple:", orderStatus);

// 8. Tuple as a function return type (clean multi-value return)
function splitBill(amount: number, people: number): readonly [perPerson: number, remainder: number] {
  const perPerson = Math.floor(amount / people);
  const remainder = amount % people;
  return [perPerson, remainder];
}

const [eachPays, leftover] = splitBill(500, 3);
console.log("Each pays:", eachPays, "| Remainder:", leftover);

// 9. Tuple as function rest parameters (...args)
function printSummary(...entry: OrderEntry): void {
  const [entryId, name, bill, code = "NONE", ...dishes] = entry;
  console.log(`#${entryId} ${name} | Rs.${bill} | Code: ${code} | Dishes: ${dishes.length}`);
}

printSummary(104, "Meera", 640, undefined, "Idli", "Vada", "Kesari Bath");
