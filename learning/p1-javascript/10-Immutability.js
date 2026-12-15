// Understanding Mutability in js
const items1 =[
    {id:121,name:"Pen",sold:true},
    {id:122,name:"Pencil",sold:false},
    {id:123,name:"Bottle",sold:false}
]
console.log(items1)
// ❌ Mutation: directly modifies the original array.
items1.push({id:181,name:"Rubber",sold:true})
console.log(items1)
// Arrays: use spread instead of .push() or .unshift()
const items = [
  { id: 1, title: "Fix login", done: false },
  { id: 2, title: "Write tests", done: false },
];

const addedAtEnd = [...items, { id: 3, title: "Deploy", done: false }];
const addedAtStart = [{ id: 0, title: "Plan sprint", done: true }, ...items];

console.log(items.length); // 2 (original unchanged)
console.log(addedAtEnd.length); // 3

// Objects: spread existing keys, then add/override properties
const user = { id: 1, name: "Asha" };
const userWithRole = { ...user, role: "admin" };

console.log(user); // { id: 1, name: "Asha" }
console.log(userWithRole); // { id: 1, name: "Asha", role: "admin" }

// Improved learning on immutability

const initialItems = [
  { id: 1, label: "Draft", done: false },
  { id: 2, label: "Review", done: false },
  { id: 3, label: "Ship", done: false },
];

// 1. Update one item with map + spread
const updatedOnce = initialItems.map((i) =>
  i.id === 2 ? { ...i, done: true } : i
);

// 2. Delete one item with filter
const withoutId1 = updatedOnce.filter((i) => i.id !== 1);

// 3. Pure state updater function
function updateState(items, id, newState) {
  return items.map((item) =>
    item.id === id ? { ...item, state: newState } : item
  );
}

const nextState = updateState(initialItems, 3, "Published");
console.assert(
    initialItems[2].state === undefined,
    "Original array was mutated!"
);

console.assert(
    nextState[2].state === "Published",
    "State update failed!"
);
console.log("Original unchanged:", initialItems);
console.log("Next state:", nextState);
console.log("Filtered:", withoutId1);

// 4. Mutating vs. non-mutating array methods reference
const mutatingMethods = ["push", "pop", "splice", "sort", "reverse"];
const nonMutatingMethods = ["map", "filter", "slice", "concat", "toSorted"];
console.log({ mutatingMethods, nonMutatingMethods });

// 5. Bonus: Object.freeze()
const frozenUser = Object.freeze({ name: "Sam", active: true });
try {
  frozenUser.active = false; // Throws TypeError in strict mode / ESM
} catch (err) {
  console.log("Blocked mutation on frozen object:", err.message);
}
console.log(frozenUser); // { name: "Sam", active: true }