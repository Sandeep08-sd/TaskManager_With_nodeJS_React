# Phase 1: Modern JavaScript Essentials

Tasks: **P1-01 → P1-16**. Write all code in `learning/p1-javascript/` and run it with `node <file>`.

**Why JavaScript before TypeScript and React?** TypeScript is JavaScript *plus types*. Every
TS file is JS once the types are removed. React is "just JavaScript": components are
functions, and props are objects. Most React confusion is really JS confusion
(references, immutability, `map`, destructuring). Master these and React becomes easy.

Suggested files: one per concept, e.g. `learning/p1-javascript/01-variables.js`, `02-references.js`...

---

## P1-01 · `let`, `const` (and why not `var`)
**Learn**
- `const` = this name can't be reassigned. **Use it by default.**
- `let` = it can be reassigned. Use it only when you need to (counters, loops).
- `var` is the old way: function-scoped and hoisted, with confusing bugs. Don't use it.
```js
const title = "Fix login bug";
// title = "x";            // ❌ TypeError: Assignment to constant variable
let count = 0;
count = count + 1;          // ✅
const item = { title: "A" };
item.title = "B";           // ✅ allowed! const protects the *name*, not the object's contents
```
**Try it:** Make a `const` array and `push` to it. Does it work? Why?

## P1-02 · Primitive vs reference types ⭐ (critical for React)
**Learn:** Primitives (`string, number, boolean, null, undefined`) are copied **by value**.
Objects and arrays are copied **by reference**: both variables point to the *same* object.
```js
let a = 5; let b = a; b = 10;            // a is still 5
const x = { state: "New" };
const y = x;                              // same object!
y.state = "Active";
console.log(x.state);                     // "Active" 😱
console.log({ a: 1 } === { a: 1 });       // false: different objects
```
**Why it matters for React:** React decides whether to re-render by comparing **references**.
Mutate an object in place and React sees "same reference" and skips the update.

## P1-03 · Functions & arrow functions
```js
function add(a, b) { return a + b; }        // declaration
const add2 = (a, b) => a + b;               // arrow: implicit return
const toItem = (title) => ({ title });      // returning an object needs ( )
const logIt = (msg) => { console.log(msg); }; // body with { } needs an explicit return
```
Functions are **values**: you can pass them as arguments (callbacks). React event handlers
and `array.map` rely on this.
**Try it:** Write `isOpen(item)` that returns `true` if `item.state` is not `"Closed"`.

## P1-04 · Template literals & string methods
```js
const id = 42, title = "Login fails";
const label = `#${id} – ${title.toUpperCase()}`;
"  Fix bug ".trim(); "bug,ui".split(","); "Login".includes("og"); "a".padStart(3, "0");
```
**Try it:** Format `"BUG-007: Login fails [Active]"` from an object.

## P1-05 · Objects & arrays basics
```js
const item = { id: 1, title: "Setup CI", tags: ["devops"], assignee: { name: "Kiran" } };
item.title; item["title"]; item.assignee.name;
Object.keys(item); Object.entries(item);
const items = [item]; items.length; items[0];
```

## P1-06 · Destructuring ⭐
```js
const { title, assignee: { name } } = item;     // object destructuring
const [first, second] = ["New", "Active"];      // array destructuring
function card({ title, state = "New" }) { }     // in parameters, with a default
```
**Why it matters:** every React component does `function Card({ title, state }) {...}`, and
`const [count, setCount] = useState(0)` is array destructuring.

## P1-07 · Spread & rest ⭐
```js
const updated = { ...item, title: "New title" };   // copy + override (NEW object)
const more = [...items, newItem];                    // copy + append (NEW array)
function log(first, ...rest) { }                     // rest collects the remaining args
```
**Try it:** Prove `updated !== item` but `updated.tags === item.tags`. That's a **shallow copy**.
What does that mean for nested objects?

## P1-08 · Array methods: `map`, `filter`, `find`, `some`, `every` ⭐
```js
const titles = items.map(i => i.title);                 // transform each → new array
const open   = items.filter(i => i.state !== "Closed"); // keep matches → new array
const bug    = items.find(i => i.type === "Bug");       // first match or undefined
const anyBug = items.some(i => i.type === "Bug");       // boolean
```
**Why it matters:** in React, you render lists with `items.map(i => <Card ... />)` and filter
with `filter`. No `for` loops in JSX.

## P1-09 · `reduce` & `sort`
```js
const points = items.reduce((sum, i) => sum + i.points, 0);
const byState = items.reduce((acc, i) => { acc[i.state] = (acc[i.state] ?? 0) + 1; return acc; }, {});
const sorted = [...items].sort((a, b) => a.priority - b.priority); // copy first: sort MUTATES!
```
Newer alternative: `items.toSorted(...)` returns a new array.

## P1-10 · Immutability ⭐⭐ (most important concept for React state)
Update data by **creating new objects**, never by changing existing ones.
```js
// ❌ mutation
items[0].state = "Active";
items.push(newItem);
// ✅ immutable updates
const next1 = items.map(i => i.id === 1 ? { ...i, state: "Active" } : i); // update one
const next2 = [...items, newItem];                                         // add
const next3 = items.filter(i => i.id !== 1);                               // delete
```
**Try it:** Write `updateState(items, id, newState)` that returns a new array and leaves the
original untouched. Prove it with `console.log`.

## P1-11 · Truthy/falsy, `?.` and `??`
Falsy values: `false, 0, "", null, undefined, NaN`. Everything else is truthy.
```js
const name = item.assignee?.name;          // undefined instead of a crash if assignee is missing
const shown = item.assignee?.name ?? "Unassigned";  // ?? falls back only on null/undefined
const pts = 0 || 5;   // 5  (|| treats 0 as falsy, often a bug)
const pts2 = 0 ?? 5;  // 0  ✅
```

## P1-12 · Modules: `import` / `export`
Add `"type": "module"` to a `learning/p1-javascript/package.json`, or name files `.mjs`.
```js
// workItems.js
export const STATES = ["New", "Active", "Resolved", "Closed"];
export function isOpen(i) { return i.state !== "Closed"; }
export default function createItem(title) { return { id: Date.now(), title, state: "New" }; }
// main.js
import createItem, { STATES, isOpen } from "./workItems.js";
```
Named vs default exports: prefer **named** (easier to rename safely and to auto-import).

## P1-13 · Classes & `this` (enough to read code)
Modern React uses functions, not classes. But you'll meet classes in Node libraries and errors
(`class NotFoundError extends Error`). Learn `constructor`, methods, `extends`, and
why arrow functions don't have their own `this`.

## P1-14 · Promises & `async/await` ⭐
Some work takes time (network, disk). JS doesn't wait. It continues, and runs your code
later when the result is ready.
```js
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
async function loadItems() {
  try {
    await wait(500);                 // pauses THIS function only, not the program
    return [{ id: 1, title: "A" }];
  } catch (err) {
    console.error("Failed", err);
    throw err;
  }
}
loadItems().then(items => console.log(items));
console.log("I run first!");         // why?
```
Also learn `Promise.all([...])` to run requests in parallel.

## P1-15 · `fetch` & JSON
```js
const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
if (!res.ok) throw new Error(`HTTP ${res.status}`);   // fetch does NOT throw on 404/500!
const todos = await res.json();
JSON.stringify({ a: 1 }); JSON.parse('{"a":1}');
```
(Top-level `await` works in ES modules.)

## P1-16 · 🏁 Mini-project: work-item toolkit (JavaScript)
Create `learning/p1-javascript/toolkit/` with:
- `data.js`: 8 work items `{ id, title, type, state, priority, points, assignee? }`
- `workItems.js`: export pure functions (no mutation!):
  `addItem`, `updateItem(items, id, changes)`, `removeItem`, `filterBy(items, { state, type, assignee })`,
  `search(items, text)`, `totalPoints`, `countByState`, `sortByPriority`
- `main.js`: call each function, print results, and **prove the original array never changes**.

**Bonus:** add `canTransition(from, to)`. For example, `New → Closed` is not allowed and must
go through `Active`.

✅ Tell Claude **"done P1-16"** and share the folder. You'll get a code review, and then the TypeScript
phase, where you'll convert this exact toolkit to TS and watch the compiler catch bugs.

---

### Phase 1 check yourself
1. Why does `const arr = []; arr.push(1)` work?
2. Why is `{a:1} === {a:1}` false, and why does React care?
3. Write an immutable update of item #3's title from memory.
4. What's the difference between `||` and `??`?
5. Why does `console.log("I run first!")` print before the async result?
6. Does `fetch` throw on a 500 response?
