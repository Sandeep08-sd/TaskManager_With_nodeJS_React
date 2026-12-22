# Phase 1: Modern JavaScript Essentials

Tasks: **P1-01 → P1-17**. Write all code in `learning/p1-javascript/` and run it with `node <file>`.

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

## P1-17 · 🏁 Mini-project 2: Board service (fake API → client → store → board)

**Why this project:** P1-16 was pure functions on an array. A real tracker also has to:
**load** data asynchronously, **validate** input, **handle HTTP errors**, **hold state** that
changes over time, **notify** the UI when it changes, and **keep a history**. This project builds
a tiny version of that whole pipeline in plain JS, with no React and no server:

```
fakeServer.js ──(Promise, JSON)──▶ apiClient.js ──▶ WorkItemStore.js ──▶ board.js ──▶ main.js
 "the backend"                      "fetch wrapper"   "app state"          "Kanban view"   "the UI"
```

Each file is a preview of something you'll build for real later:

| File | Becomes later | Phase |
|---|---|---|
| `fakeServer.js` | Express API | P5 |
| `apiClient.js` | the React app's API layer, TanStack Query | P5-12, P5-13 |
| `validation.js` | form validation, then Zod on the server | P3-13, P5-07 |
| `WorkItemStore.js` (`reducer` + `subscribe`) | `useReducer`, Context | P3-20, P3-21 |
| `history` in the store | audit/history table | P6-13 |
| `board.js` | Kanban board page | P4-04 |
| joining items with users | SQL `JOIN` | P6-06 |

**Rules:** the same as P1-16. Write it yourself, ask for hints, not answers. Reuse your P1-16
functions by **importing** them. Don't copy them.

### Folder
```
learning/p1-javascript/board/
├── package.json      { "type": "module" }
├── fakeServer.js     pretends to be the backend
├── validation.js     checks user input
├── apiClient.js      wraps fakeFetch: errors, JSON
├── WorkItemStore.js  reducer + class that holds state
├── board.js          Kanban columns + team summary
└── main.js           async main(): runs everything + console.assert
```
Run it with: `node learning/p1-javascript/board/main.js`

---

### Step 1 · `fakeServer.js`: a pretend backend (P1-14, P1-15)

Export **one** function: `fakeFetch(path, options = {})`. It must behave like real `fetch`:
- It returns a **Promise** that resolves after a random delay of 50–200 ms.
- It resolves to a Response-like object: `{ ok, status, json() }`, where `json()` **also returns a Promise**.
- It **does not reject** on 404/400. It resolves with `ok: false`, the way real `fetch` does (P1-15).

Store the data **as a JSON string**, not as objects:
`let db = JSON.stringify({ items: workItems, users: [...] })`. Every request does `JSON.parse(db)`,
and every write does `db = JSON.stringify(...)`. That's what really happens over HTTP: the client
never gets your server's objects, only text. This also means the client **can't mutate** the server data.

Routes to support:

| Request | Response |
|---|---|
| `GET /items` | 200, all items |
| `GET /items/3` | 200, the item; **404** `{ error: "Item 3 not found" }` if it doesn't exist |
| `GET /users` | 200, 3–4 users: `{ email, name, role }` (use the same emails as `assignee` in your data) |
| `POST /items` with `{ body: JSON.string }` | 201 + the created item with a new id (use your `nextId`); **400** + `{ errors }` if invalid (use `validation.js`) |
| `PATCH /items/3` with `{ body }` | 200 + the updated item; 404; **409** `{ error }` if the state change is not allowed (use `canTransition`) |
| anything else | 404 |

<details><summary>💡 Hints</summary>

- **Delay:** a "sleep" helper is one line: a `new Promise` whose `resolve` you pass to `setTimeout`. Then `await sleep(ms)`.
- **Routing:** `path.split("/")` on `"/items/3"` gives `["", "items", "3"]`. Use array destructuring to skip the empty first element: `const [, resource, id] = ...`.
- `id` from the URL is a **string**. Your data ids are numbers. You already know what `===` does with `"3"` vs `3`. Convert it once, at the edge.
- **Method:** `const { method = "GET", body } = options;`. That's a destructuring default (P1-06).
- Write a small helper `respond(status, data)` that builds the Response-like object, so every route is one line.
- Why is `json()` async in real `fetch`? Because the body arrives in pieces over the network. Make yours `async` too, so your client code is written the real way.
</details>

---

### Step 2 · `validation.js`: check input before trusting it (P1-04, P1-06, P1-11)

Export `validateWorkItem(input)`. It returns **one of two shapes**:
```js
{ ok: true,  value: { title, type, state, priority, points, assignee, tags } }   // cleaned
{ ok: false, errors: { title: "Title is required", priority: "Priority must be 1–4" } }
```

| Field | Rule | Cleaning |
|---|---|---|
| `title` | required, 3–100 characters **after trim** | trimmed |
| `type` | one of `TYPES` | |
| `state` | optional, defaults to `"New"`; must be one of `STATES` | |
| `priority` | integer 1–4, defaults to `3` | |
| `points` | number ≥ 0, defaults to `0` | |
| `assignee` | optional; if present, must contain `"@"` | missing → `null` |
| `tags` | optional array of strings, defaults to `[]` | trimmed, lowercased, **duplicates removed** |

<details><summary>💡 Hints</summary>

- Start with `const { title = "", type, state = "New", priority = 3, ... } = input ?? {};`. Defaults only apply to `undefined`, not to `null`. Test both and see what happens.
- Build `errors` as an object, then decide at the end: `Object.keys(errors).length === 0`.
- Collect **all** errors, don't stop at the first. A form needs to show all red fields at once.
- `Number.isInteger(2.5)` → `false`. Use it for priority.
- Removing duplicates: `[...new Set(array)]`. Look up `Set` (5 minutes, worth it).
- Never return the `input` object itself in `value`. Build a **new** object with only the allowed fields. That way a caller can't sneak in `{ id: 999, isAdmin: true }`. That's a real security habit (it's called *mass assignment*, and it's in the OWASP list in P7).
</details>

---

### Step 3 · `apiClient.js`: one place that talks to the server (P1-13, P1-14, P1-15)

Export:
1. `class HttpError extends Error` with `status` and `details` (the response body).
2. `async function request(path, options)`: calls `fakeFetch`, parses JSON, and **throws `HttpError` if `!res.ok`**. Otherwise it returns the data.
3. Small functions that use it: `getItems()`, `getItem(id)`, `getUsers()`, `createItem(input)`, `updateItem(id, changes)`.

<details><summary>💡 Hints</summary>

- Your `NotFoundError` from P1-13 is the template for `HttpError`. Add `status` as a property, and remember to set `this.name`.
- This is the **only** place that checks `res.ok`. The functions in item 3 should each be one line. That's the point of a wrapper: if you later add an auth token or logging, you change one function.
- `createItem` must send `body: JSON.stringify(input)`. The server expects text, like a real server.
- Name clash: you already have `updateItem` in P1-16. Use `import { updateItem as updateLocal }` or give the API one a different name. Which is clearer?
</details>

---

### Step 4 · `WorkItemStore.js`: state that changes over time (P1-10, P1-13, closures)

**Part A: a pure `reducer(items, action)`**, exported separately. It takes the current items and
an "action" object that describes **what happened**, and returns the **new** items:
```js
{ type: "loaded",       items }
{ type: "added",        item }
{ type: "updated",      id, changes }
{ type: "removed",      id }
```
An unknown `type` → return `items` unchanged. Use a `switch` and your P1-16 functions.

**Part B: `class WorkItemStore`**
| Member | What it does |
|---|---|
| `#items`, `#listeners`, `#history` | **private** fields (`#`); nobody outside can change them |
| `getItems()` | returns the current items |
| `dispatch(action)` | `#items = reducer(#items, action)`; adds `{ at: new Date().toISOString(), ...action }` to `#history`; calls every listener with the new items |
| `subscribe(listener)` | adds the listener and **returns a function that removes it** (unsubscribe) |
| `getHistory()` | returns a **copy** of the history |
| Bonus: `undo()` | goes back to the items before the last action |

<details><summary>💡 Hints</summary>

- **Why a reducer?** All the ways state can change are listed in one `switch`. That's exactly what React's `useReducer` is (P3-20). You're writing it before you meet it.
- `subscribe` returning a function is a **closure**: the returned arrow function "remembers" which `listener` to remove. React's `useEffect` cleanup works the same way (P3-16).
- To remove a listener immutably: `filter((l) => l !== listener)`. Functions are compared by **reference** (P1-02).
- The `this` trap: `this.#listeners.forEach(function (l) { l(this.#items) })` breaks. Why? Fix it with an arrow function, and be able to explain why that fixes it.
- `getHistory()` returns a copy. Why? Try returning `this.#history` directly, then `push` into it from `main.js`, and see what happens to the store.
- **Undo** (bonus): don't try to reverse each action. Keep the previous `items` arrays. Because you never mutated them, old arrays are still valid snapshots. That's the payoff of immutability.
</details>

---

### Step 5 · `board.js`: the Kanban view + team summary (P1-08, P1-09)

**`buildBoard(items)`** returns one column per state, **in `STATES` order**, including empty columns:
```js
[
  { state: "New",    count: 4, points: 23, items: [/* sorted by priority, then id */] },
  { state: "Active", count: 4, points: 12, items: [...] },
  { state: "Resolved", ... }, { state: "Closed", ... }
]
```

**`formatBoard(board)`** returns a text board, something like:
```
New (4 · 23pt)        Active (4 · 12pt)     Resolved (1 · 3pt)    Closed (1 · 8pt)
#1 P1 Create theme…   #4 P1 Fix login…      #6 P2 Add API err…    #9 P2 Optimize a…
```

**`teamSummary(items, users)`** joins items with users:
```js
[
  { name: "Sandeep", email: "sandeep@gmail.com", open: 2, openPoints: 13, done: 0 },
  ...,
  { name: "Unassigned", email: null, open: 2, openPoints: 8, done: 0 }
]
```
Here "open" means New + Active, and "done" means Resolved + Closed. Sort by `openPoints`, highest first.
Include users with **no** items (count 0). A manager wants to see who is free.

<details><summary>💡 Hints</summary>

- `buildBoard`: start from `STATES.map(...)`, **not** from the items. That's how empty columns appear and the order is fixed. Inside, reuse `filterBy`, `sortByPriority` and `totalPoints`.
- `formatBoard`: `padEnd(22)` to make columns, and `slice(0, 14) + "…"` to cut long titles. The number of rows is the length of the **longest** column (`Math.max(...)`). Some cells will be empty (`?? ""`).
- `teamSummary`: the slow way is `users.map(u => items.filter(i => i.assignee === u.email))`. That loops over all items once **per user**. A faster way: group once with your `groupByAssignee`, then look each user up. This is the "N+1" problem in miniature (P6-15). Do the slow version first, then improve it.
- Don't forget items whose assignee isn't in `users` at all. Where should they go?
</details>

---

### Step 6 · `main.js`: the "UI" (P1-14: async/await, try/catch, Promise.all)

Write an `async function main()` and call it with `main().catch(...)` at the bottom, so nothing fails silently. Inside:
1. Load items **and** users **in parallel** with `Promise.all`. Log how long it took (`performance.now()`). Then load them one after another and compare.
2. Create the store, `subscribe` a logger that prints `"store changed: N items"`, then dispatch `loaded`.
3. Create an item through `createItem`. Dispatch `added` with the item **the server returned** (it has the real id).
4. Try to create an **invalid** item. Catch the `HttpError`, assert `status === 400`, and print the errors.
5. `getItem(999)` → catch, assert 404.
6. Move an item New → Active through the API (200), then try an invalid jump (409).
7. Call the unsubscribe function, dispatch once more, and prove the logger **didn't** run.
8. Print `formatBoard(buildBoard(store.getItems()))` and `console.table(teamSummary(...))`.
9. Assert that the history length is what you expect.

**Silence = success:** every check is a `console.assert`. Expected values are worked out by hand.

<details><summary>💡 Hints</summary>

- `Promise.all` fails as soon as **one** promise fails. Bonus: try `Promise.allSettled` with one bad request and print each result's `status`.
- To prove a listener didn't run: let it increment a counter variable, and check the counter before and after.
- Forgetting `await` is the #1 async bug: you get `Promise { <pending> }` instead of data. If you see that, you know what's missing.
- Testing that something throws: the same `try/catch` + `instanceof` pattern as in P1-16.
</details>

---

### Concepts covered (all of P1)
| Topic | Where you use it |
|---|---|
| P1-01 `let`/`const` | `let db` in the server (the only reassignment), `const` everywhere else |
| P1-02 references | removing listeners; `getHistory` copy; undo snapshots |
| P1-03 functions | callbacks, functions returned from functions (unsubscribe) |
| P1-04 strings | trim/lowercase in validation, `padEnd` and `slice` in `formatBoard` |
| P1-05 objects/arrays | actions, Response object, columns |
| P1-06 destructuring | URL parts, options with defaults, validation input |
| P1-07 spread/rest | history entries, cleaned `value` |
| P1-08 array methods | `buildBoard`, `teamSummary`, listeners |
| P1-09 reduce/sort | column points, team summary sort |
| P1-10 immutability | reducer, server JSON copies, undo |
| P1-11 `?.` `??` | missing assignee, empty board cells, `input ?? {}` |
| P1-12 modules | 6 files + importing from `../toolkit/` |
| P1-13 classes | `HttpError`, `WorkItemStore`, private `#` fields, `this` |
| P1-14 async | everything in `main.js`, `Promise.all` |
| P1-15 fetch/JSON | `fakeFetch`, `ok`/`status`, `JSON.stringify`/`parse` |

### Edge cases I will test in review
- `validateWorkItem(null)`, `{}`, `{ title: "   " }`, `{ priority: 2.5 }`, `{ tags: ["UI", "ui ", "Ui"] }` → one tag
- `validateWorkItem({ ...valid, id: 999, isAdmin: true })` → `value` has **no** `id` or `isAdmin`
- `fakeFetch("/nope")` → 404, and it **resolves**, doesn't reject
- Changing an object returned by `getItems()` from the API, then fetching again → server data unchanged
- `buildBoard([])` → 4 empty columns, in order
- `subscribe` the same listener twice, unsubscribe once. What happens? (Decide, and document your decision in a comment.)
- `reducer(items, { type: "unknown" })` → the same `items`

### Quality checklist
- [ ] `fakeServer.js` is the only file that knows `db`. `apiClient.js` is the only file that calls `fakeFetch`
- [ ] `reducer`, `validation` and `board` are **pure**: no `await`, no `console.log`, no `Date`
- [ ] Every `async` call is `await`ed or returned. No floating promises
- [ ] Errors have a type (`HttpError`), a status, and a human message
- [ ] No duplicated logic: P1-16 functions are imported, not rewritten

✅ Commit, then tell Claude **"done P1-17"**.

---

### Phase 1 check yourself
1. Why does `const arr = []; arr.push(1)` work?
2. Why is `{a:1} === {a:1}` false, and why does React care?
3. Write an immutable update of item #3's title from memory.
4. What's the difference between `||` and `??`?
5. Why does `console.log("I run first!")` print before the async result?
6. Does `fetch` throw on a 500 response?
