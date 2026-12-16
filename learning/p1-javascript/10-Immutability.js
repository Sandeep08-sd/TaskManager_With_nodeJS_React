"use strict";

// Understanding Mutability and Immutability in JavaScript

// 1. Understanding Mutability
const items1 = [
    { id: 121, name: "Pen", sold: true },
    { id: 122, name: "Pencil", sold: false },
    { id: 123, name: "Bottle", sold: false }
];

console.log("Original items:", items1);
/*
// ❌ Mutation: directly modifies the original array.
// Avoid this when updating React state.
items1.push({ id: 181, name: "Rubber", sold: true });

console.log("Mutated items:", items1);
*/

// 2. Array Immutability
// Use spread instead of push() or unshift().

const items = [
    { id: 1, title: "Fix login", done: false },
    { id: 2, title: "Write tests", done: false }
];

const addedAtEnd = [
    ...items,
    { id: 3, title: "Deploy", done: false }
];

const addedAtStart = [
    { id: 0, title: "Plan sprint", done: true },
    ...items
];

console.log("Original array length:", items.length); // 2
console.log("Added at end:", addedAtEnd);
console.log("Added at start:", addedAtStart);

console.assert(items.length === 2, "Original array was mutated!");


// 3. Object Immutability
// Spread existing properties, then add or override properties.

const user = { id: 1, name: "Asha" };

const userWithRole = { ...user, role: "admin" };

console.log("Original user:", user);
console.log("Updated user:", userWithRole);

console.assert(user.role === undefined, "Original user was mutated!");


// 4. Immutable State Updates

const initialItems = [
    { id: 1, label: "Draft", done: false },
    { id: 2, label: "Review", done: false },
    { id: 3, label: "Ship", done: false }
];

// Update one item using map() and spread.
const updatedOnce = initialItems.map((i) =>
    i.id === 2 ? { ...i, done: true } : i
);

console.log("Updated items:", updatedOnce);

// Verify that the original item is unchanged.
console.assert(
    initialItems[1].done === false,
    "Original item was mutated!"
);


// 5. Delete an item using filter()

const withoutId1 = updatedOnce.filter((i) => i.id !== 1);

console.log("Filtered items:", withoutId1);


// 6. Pure State Updater Function

function updateState(items, id, newState) {
    return items.map((item) =>
        item.id === id ? { ...item, state: newState } : item
    );
}

const nextState = updateState(initialItems, 3, "Published");

// Verify that the original object was not mutated.
console.assert(
    initialItems[2].state === undefined,
    "Original array was mutated!"
);

// Verify that the new state was updated successfully.
console.assert(
    nextState[2].state === "Published",
    "State update failed!"
);

console.log("Original unchanged:", initialItems);
console.log("Next state:", nextState);
console.log("Filtered:", withoutId1);


// 7. Mutating vs. Non-mutating Array Methods

const mutatingMethods = [
    "push",
    "pop",
    "shift",
    "unshift",
    "splice",
    "sort",
    "reverse"
];

const nonMutatingMethods = [
    "map",
    "filter",
    "slice",
    "concat",
    "toSorted",
    "toReversed",
    "toSpliced",
    "with"
];

console.log({ mutatingMethods, nonMutatingMethods });


// 8. Object.freeze()

const frozenUser = Object.freeze({
    name: "Sam",
    active: true
});

// Sloppy mode: silently ignores the mutation.
// Strict mode: throws a TypeError.
// ES modules automatically use strict mode.

try {
    frozenUser.active = false;
} catch (err) {
    console.log("Blocked mutation on frozen object:", err.message);
}

console.log("Frozen user:", frozenUser);

console.assert(
    frozenUser.active === true,
    "Frozen object was mutated!"
);


// 9. Object.freeze() is Shallow

const employee = Object.freeze({
    name: "Sandeep",
    skills: ["Java", "Python"]
});

// ✅ Allowed because the nested array is not frozen.
employee.skills.push("JavaScript");

console.log("Shallow frozen object:", employee);

console.log("Is employee frozen?", Object.isFrozen(employee));
// true

console.log("Is skills array frozen?", Object.isFrozen(employee.skills));
// false


// 10. Freezing Nested Properties

const frozenEmployee = Object.freeze({
    name: "Sandeep",
    skills: Object.freeze(["Java", "Python"])
});

try {
    frozenEmployee.skills.push("JavaScript");
} catch (err) {
    console.log("Blocked nested mutation:", err.message);
}

console.log("Frozen employee:", frozenEmployee);

console.log("Is nested array frozen?",
    Object.isFrozen(frozenEmployee.skills)
);
// true