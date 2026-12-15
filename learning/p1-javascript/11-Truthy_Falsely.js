// Truthy and falsy in js
const items = [];
if (items) {
  console.log("Has items");
} else {
  console.log("Empty");
}

// 1. All 6 falsy values
const falsyValues = [false, 0, "", null, undefined, NaN];
for (const v of falsyValues) {
  console.log(v, "->", Boolean(v)); // all print false
}

// 2. [] and {} are truthy; check length explicitly
const emptyArr = [];
const emptyObj = {};
console.log(Boolean(emptyArr), Boolean(emptyObj)); // true, true
console.log("Has items:", emptyArr.length > 0); // false

// 3. Optional chaining (?.) on properties and methods
const user = { profile: { name: "Asha" } };
console.log(user.address?.city); // undefined (no crash)
console.log(user.onSave?.()); // undefined (method doesn't exist, no crash)

// 4. ?? vs ||
// Use || when any falsy value (like "" or 0) should trigger a default.
// Use ?? when 0, false, or "" is valid and only null/undefined should trigger a default.
console.log(0 || 5); // 5
console.log(0 ?? 5); // 0

// 5. && shortcut (common in React for conditional rendering)
const isAdmin = true;
isAdmin && console.log("Welcome"); // "Welcome"