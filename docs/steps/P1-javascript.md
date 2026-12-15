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

**Why modules exist:** without them, every file shares one global scope, so two files that both
declare `items` overwrite each other. A **module** is a file with its *own private scope*.
Nothing leaves it unless you `export` it, and nothing comes in unless you `import` it.
You get small files, clear dependencies, and private helpers. In React, **every component is
a module**.

### 1. Named exports: many per file, imported with `{ }`
```js
// workItems.js
export const STATES = ["New", "Active", "Resolved", "Closed"];
export function isOpen(item) { return item.state !== "Closed"; }
function secretHelper() {}            // NOT exported → private to this file

// main.js
import { STATES, isOpen } from "./workItems.js";
```
The names must match **exactly**, case included: `getProductById` ≠ `getProductByID`.

### 2. Default export: one per file, imported without `{ }`, under any name you like
```js
// createItem.js
export default function createItem(title) { return { id: Date.now(), title, state: "New" }; }

// main.js
import createItem from "./createItem.js";
import makeItem from "./createItem.js";    // also works, and that's the danger: names drift
```

### 3. Renaming and grouping
```js
import { isOpen as isItemOpen } from "./workItems.js";   // rename on import
import * as WI from "./workItems.js";                     // everything as one object
WI.isOpen(item); WI.STATES;
export { isOpen as isNotClosed };                         // rename on export
```

### 4. Re-exporting: an "index" barrel file
```js
// toolkit/index.js: one entry point for the whole folder
export * from "./workItems.js";
export { default as createItem } from "./createItem.js";
// elsewhere: import { isOpen, createItem } from "./toolkit/index.js";
```

### 5. The two module systems in Node (you will meet both)
| | **ES Modules (ESM)**: modern, use this | **CommonJS (CJS)**: older Node code |
|---|---|---|
| Export | `export function f() {}` | `module.exports = { f }` |
| Import | `import { f } from "./a.js"` | `const { f } = require("./a")` |
| When loaded | Before the code runs (static) | While the code runs (dynamic) |
| File extension in path | **Required** (`./a.js`) | Optional |

How Node decides which one a `.js` file is:
1. The nearest `package.json` has `"type": "module"` → ESM. *(Recommended: be explicit.)*
2. The file is named `.mjs` → ESM. `.cjs` → CommonJS.
3. Neither: recent Node versions **guess** from the syntax (does the file contain `import`/`export`?).
   It works, but costs a little startup time. Explicit beats implicit.

A `package.json` only applies to its **own folder and the folders below it**. One inside
`toolkit/` does nothing for files one level up.

### 6. Rules of thumb (what seniors do)
- Prefer **named exports**. Renames are safe across the codebase (F2 in VS Code), and auto-import
  finds them by name. React's own docs examples use default exports for components, so you'll see both.
- Keep imports at the **top** of the file. They're hoisted anyway.
- One module = one responsibility. If a file needs a long comment to explain what it does, split it.
- Avoid **circular imports** (a imports b, b imports a). They cause `undefined` at startup.
- Imports are **read-only live bindings**: you can't do `STATES = []` from the importing file.

**Try it:**
1. Fix `Export.js` and `Import.js` (see your review notes in chat).
2. Add a default export, and import it under two different names.
3. Use `import * as Shop from "./Export.js"` and call `Shop.getAvailableProduct()`.
4. Try `product = []` in `Import.js`. Read the error and explain it.
5. Write the same export/import with CommonJS in `.cjs` files, and compare.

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

**Why this project:** this is the *core logic* of your tracker. In P2 you convert it to
TypeScript. In P3 these exact functions become the state updates of your React app (`setItems(addItem(items, ...))`).
In P5 they move into the API's service layer. So write it carefully. You'll reuse it 3 times.

**Rule:** write it yourself, from memory and the guide. No copy-paste, no AI-generated code.
If you get stuck for more than 20 minutes, ask Claude for a *hint*, not the answer.

### Folder
```
learning/p1-javascript/toolkit/
├── package.json     { "type": "module" }   (already exists)
├── data.js          the sample data and constants
├── workItems.js     pure functions: the "business logic"
└── main.js          runs everything and prints the results (your manual test)
```
Run it with: `node learning/p1-javascript/toolkit/main.js`

### Step 1 · `data.js`: the data model
Export two constants and an array:
```js
export const TYPES  = [/* "Epic", "Feature", "UserStory", "Task", "Bug" */];
export const STATES = [/* "New", "Active", "Resolved", "Closed" */];
export const workItems = [ /* 8 items */ ];
```
Each work item has this shape:
| Field | Example | Rule |
|---|---|---|
| `id` | `1` | unique number |
| `title` | `"Login fails on Safari"` | non-empty string |
| `type` | `"Bug"` | one of `TYPES` |
| `state` | `"Active"` | one of `STATES` |
| `priority` | `1` | 1 (highest) to 4 |
| `points` | `5` | story points, `0` allowed |
| `assignee` | `"Sandeep"` | **optional**: leave it out on 2 items |
| `tags` | `["ui", "auth"]` | array, can be empty |

Your data must include: every type at least once, every state at least once, 2 unassigned
items, and 1 item with `points: 0`. This test data is chosen to expose edge-case bugs.

### Step 2 · `workItems.js`: the functions (all **pure**: never change the input)
| # | Function | Returns | Concept practiced |
|---|---|---|---|
| 1 | `addItem(items, newItem)` | new array with the item at the end | spread (P1-07) |
| 2 | `updateItem(items, id, changes)` | new array, item `id` merged with `changes` | map + spread (P1-10) |
| 3 | `removeItem(items, id)` | new array without that item | filter |
| 4 | `getById(items, id)` | the item or `undefined` | find |
| 5 | `filterBy(items, criteria)` | items matching **all** given criteria; `criteria` keys missing → ignored | destructuring, `filter`, `?? / undefined` (P1-11) |
| 6 | `search(items, text)` | items whose title **or** tags contain `text`, case-insensitive | string methods, `some` |
| 7 | `totalPoints(items)` | sum of points | reduce |
| 8 | `countByState(items)` | `{ New: 2, Active: 3, ... }` | reduce to object |
| 9 | `sortByPriority(items)` | new sorted array (priority 1 first, then by id) | sort **without mutating** (P1-09) |
| 10 | `groupByAssignee(items)` | `{ Sandeep: [...], Unassigned: [...] }` | reduce + `??` |
| 11 | `formatItem(item)` | `"BUG-007 [Active] P1 Login fails · Sandeep"` | template literals, `padStart` |

**Bonus: workflow rules** (this becomes a real business rule in the API)
| # | Function | Rule |
|---|---|---|
| 12 | `canTransition(from, to)` | allowed: New→Active, Active→Resolved, Resolved→Closed, Resolved→Active (reopen), Active→New. Everything else is `false` |
| 13 | `changeState(items, id, newState)` | uses `canTransition`; if it's not allowed, **throws** a custom `InvalidTransitionError` (a class that `extends Error`, from P1-13) |
| 14 | `nextId(items)` | highest id + 1 (what happens with an empty array?) |

### Step 3 · `main.js`: prove it works
For **each** function, print a labelled result and check it with `console.assert`
(it prints only when something is wrong):
```js
console.assert(totalPoints(workItems) === 34, "totalPoints is wrong");   // 34 = YOUR total, added up by hand
```
Work out the expected value **by hand first**, then compare. That's what real tests do.
At the end, **prove immutability**:
```js
const snapshot = JSON.stringify(workItems);   // taken before calling anything
// ... call all functions ...
console.assert(JSON.stringify(workItems) === snapshot, "❌ something mutated the data!");
```
Also call `changeState` with a forbidden transition inside `try/catch`, and print the error message.

### Edge cases your code must handle (I will test these in review)
- `updateItem` / `removeItem` with an id that **doesn't exist** → returns an unchanged copy, no crash
- `filterBy(items, {})` → all items. `filterBy(items, { assignee: undefined })` → all items
- `search(items, "LOGIN")` finds "Login fails" (case-insensitive). `search(items, "")` → all items
- `totalPoints([])` → `0`, `countByState([])` → `{}`
- `groupByAssignee` puts items with no assignee under `"Unassigned"`
- `sortByPriority` doesn't change the original order of `workItems`

### Senior-level quality checklist
- [ ] Every function is pure: same input → same output, no `push`, `splice`, `sort` on input
- [ ] `const` everywhere except where reassignment is needed. `===` only
- [ ] Clear names: `item` for one, `items` for many. Functions are verbs (`addItem`, not `itemAdd`)
- [ ] Small functions: if one is longer than ~10 lines, split it
- [ ] Named exports only
- [ ] No `console.log` inside `workItems.js`. Logic files don't print; `main.js` does

✅ Commit, then tell Claude **"done P1-16"**. You'll get a code review. Expect questions like
"why did you use `??` here?". Then comes P2, where you'll convert this exact toolkit to TypeScript
and watch the compiler find bugs you missed.

---

### Phase 1 check yourself
1. Why does `const arr = []; arr.push(1)` work?
2. Why is `{a:1} === {a:1}` false, and why does React care?
3. Write an immutable update of item #3's title from memory.
4. What's the difference between `||` and `??`?
5. Why does `console.log("I run first!")` print before the async result?
6. Does `fetch` throw on a 500 response?
