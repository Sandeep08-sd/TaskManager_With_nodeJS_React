# Phase 2: TypeScript Fundamentals

Tasks: **P2-01 → P2-16**. Write all code in `learning/p2-typescript/` and run it with `npx tsx <file>.ts`.
Concept notes with examples and edge cases: [docs/concepts/p2-concepts.html](../concepts/p2-concepts.html)

**Why TypeScript before React?** Every React component you write will have typed **props**,
typed **state** (`useState<WorkItem[]>`) and typed **events**. If you learn TS *and* React at the
same time, you can't tell which one an error comes from. Learn TS on plain functions first
(your P1 toolkit). Then in P3, the only new thing is React.

**What TypeScript is, in one line:** JavaScript + a checker that reads your code **before** it runs
and reports mistakes. The types are then **erased**: what runs is plain JS. So TS can't
protect you at runtime from data it has never seen (API responses, user input). Remember that
sentence. P2-13 and P5-07 (Zod) are about exactly this gap.

**How each topic is laid out**
- **Cover:** the checklist of subtopics. Tick each one off in your head before moving on.
- **Learn:** the core idea + example.
- **Try it:** a small exercise. One file per topic: `learning/p2-typescript/03-basic-types.ts` etc.
- **⚠️ Watch out:** the mistake most people make.

You can do P2 and P1-17 alternately. P2-16 (the mini-project) needs your finished **P1-16** toolkit.

---

## P2-01 · Why TypeScript: compile time vs runtime
**Cover**
- [ ] Compile time (checker reads code) vs runtime (code executes): which errors appear when
- [ ] "Types are erased": what the output JS looks like
- [ ] Static typing vs dynamic typing; what "type safety" does and doesn't guarantee
- [ ] The cost: setup, a build step, learning curve. The benefit: autocomplete, safe refactors, fewer runtime bugs
- [ ] Where TS **can't** help: JSON from an API, `localStorage`, user input (data from outside)

**Learn**
```ts
function formatId(id: number) { return `#${id}`; }
formatId("08");   // ❌ compile error: Argument of type 'string' is not assignable to parameter of type 'number'
```
That's the exact `"08"` vs `8` bug you debugged in P1-16. TS reports it as you type, before running anything.

**Try it:** List 3 bugs you fixed in P1-16 (hint: `"08"`, `Priority` vs `priority`, a missing `return`).
For each, write one line: *"would TS have caught it? why?"* You'll check your answers in P2-16.

**⚠️ Watch out:** TS checking passing ≠ program correct. `totalPoints` returning the wrong sum is
still a valid `number`. Types catch **shape** mistakes, not **logic** mistakes. You still need tests.

---

## P2-02 · Running TS: `tsc`, `tsx`, `tsconfig.json`, strict mode
**Cover**
- [ ] Install: `typescript`, `tsx`, `@types/node` as **dev** dependencies (why "dev"?)
- [ ] `tsc` = the type checker/compiler; `tsx` = runs `.ts` directly, **without** type checking
- [ ] `npx tsc --noEmit` = "check only, don't write .js files"
- [ ] `tsconfig.json`: `strict`, `target`, `module`, `moduleResolution`, `noEmit`, `include`
- [ ] What `strict: true` switches on (`strictNullChecks`, `noImplicitAny`, ...)
- [ ] Extra safety flags: `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` (know they exist)
- [ ] An npm script: `"check": "tsc --noEmit"`
- [ ] `@types/...` packages: types for libraries written in plain JS

**Learn: setup (do this once)**
```bash
cd learning/p2-typescript
npm init -y
npm install -D typescript tsx @types/node
npx tsc --init
```
Then replace the generated `tsconfig.json` with this minimal one (and read each line):
```jsonc
{
  "compilerOptions": {
    "target": "ES2023",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,                       // ⭐ never turn this off
    "noUncheckedIndexedAccess": true,     // arr[0] might be undefined, and TS says so
    "noEmit": true,                       // we only check; tsx runs the code
    "allowImportingTsExtensions": true,   // lets you write import ... from "./types.ts"
    "types": ["node"],                    // TS 6+ no longer loads @types/* automatically
    "skipLibCheck": true
  },
  "include": ["**/*.ts"]
}
```
**Imports:** write the real file name: `import { STATES } from "./types.ts";`. (Like P1, the extension is required.
Some projects write `"./types.js"` even though the file is `.ts`. That's the other convention, and it's why you'll see it online.)
Add to `package.json`: `"type": "module"` and `"scripts": { "check": "tsc --noEmit" }`.

Two commands, two jobs:
```bash
npx tsx 03-basic-types.ts   # RUN it (fast, ignores type errors!)
npm run check               # CHECK all files for type errors
```

**Try it:** Write `const n: number = "hi";`. Run it with `tsx` (it runs!), then with `npm run check` (it fails). Explain why.

**⚠️ Watch out (setup):**
- Run `npm install -D typescript` **before** any `npx tsc`. Without it, `npx tsc` downloads an unrelated,
  deprecated package called `tsc` and prints "This is not the tsc command you are looking for".
- You'll get **TypeScript 7** (rewritten in Go, about 10× faster). Most tutorials online show TS 5.
  The language is the same, but some defaults changed. For example, without `"types": ["node"]`, `process` is
  "Cannot find name 'process'".

**⚠️ Watch out:** `tsx` and Vite **don't type check**. If you only ever run, you'll never see your
type errors. The red squiggles in VS Code and `npm run check` are what matter. In CI (P8) `tsc` runs on every push.

---

## P2-03 · Basic types & type inference
**Cover**
- [ ] Primitive types: `string`, `number`, `boolean`, `null`, `undefined`, (`bigint`, `symbol`: just know them)
- [ ] Annotation syntax `name: type`
- [ ] **Inference:** TS works out the type from the value. Don't annotate what TS already knows
- [ ] `let` vs `const` inference: `let s = "New"` → `string`; `const s = "New"` → `"New"` (a literal type)
- [ ] Where to annotate: function **parameters** (always), return types (public functions), empty arrays/objects
- [ ] `any` (turns checking off: avoid), `unknown` (safe "I don't know": P2-13), `void`, `never`
- [ ] Hover in VS Code to see what TS inferred: your #1 learning tool

**Learn**
```ts
let title = "Fix login";         // inferred: string. No annotation needed
const state = "New";             // inferred: "New" (literal type), because const can't change
let points: number;              // annotation needed: no value yet
function double(n: number) {     // parameters: always annotate
  return n * 2;                  // return type inferred: number
}
const items = [];                // ⚠️ any[] (or never[]): annotate empty arrays → const items: string[] = [];
```

**Try it:** Write 8 variables without annotations. Hover each one and write the inferred type in a comment. Were you right?

**⚠️ Watch out:** Over-annotating (`const x: number = 5`) is noise. Under-annotating parameters
gives you implicit `any`, and `strict` will (rightly) complain.

---

## P2-04 · Arrays & tuples
**Cover**
- [ ] Array syntax: `string[]` and `Array<string>` (same thing; pick `T[]` for simple types)
- [ ] Arrays of objects: `WorkItem[]`
- [ ] Arrays of unions: `(string | number)[]` vs `string[] | number[]` (different!)
- [ ] `readonly string[]` / `ReadonlyArray<T>`: `push` becomes a compile error
- [ ] Inference through `map` / `filter` / `reduce` (hover the result)
- [ ] `reduce` needs a typed initial value: `reduce<Record<string, number>>(..., {})` or `{} as Record<...>`
- [ ] `filter` with a **type guard** to remove `undefined`: `.filter((x): x is string => x !== undefined)`
- [ ] Index access is possibly `undefined` with `noUncheckedIndexedAccess`
- [ ] **Tuples:** fixed length + a type per position: `[string, number]`
- [ ] Named tuple elements: `[name: string, count: number]`
- [ ] Optional tuple elements and `readonly` tuples
- [ ] Where tuples appear in real code: `useState` returns `[value, setter]`; `Object.entries` returns `[key, value][]`
- [ ] `as const` on arrays: `["New", "Active"] as const` → `readonly ["New", "Active"]`

**Learn**
```ts
const tags: string[] = ["ui", "auth"];
const ids: readonly number[] = [1, 2, 3];
// ids.push(4);                          // ❌ Property 'push' does not exist on type 'readonly number[]'

const entry: [string, number] = ["Active", 4];   // tuple
const [state, count] = entry;                     // destructuring keeps the types

const STATES = ["New", "Active", "Resolved", "Closed"] as const;
type State = (typeof STATES)[number];             // "New" | "Active" | "Resolved" | "Closed"
```

**Try it:** Write `useCounter(start: number)` that returns a tuple `[number, () => number]`.
Then return the same thing **without** a tuple annotation and hover it. What did TS infer, and why is that worse?

**⚠️ Watch out:** a returned `[a, b]` is inferred as an **array** `(A | B)[]`, not a tuple. Annotate the return type, or use `as const`.

---

## P2-05 · Object types: `type` alias vs `interface`
**Cover**
- [ ] Inline object types: `{ id: number; title: string }`
- [ ] `type` alias: a name for **any** type (objects, unions, tuples, functions)
- [ ] `interface`: a name for an **object** shape; can `extends` other interfaces
- [ ] Intersection `A & B` (type) vs `extends` (interface)
- [ ] Declaration merging (interfaces with the same name merge: know it exists, rarely want it)
- [ ] Excess property checks: object literals with unknown keys are errors
- [ ] Structural typing: TS compares **shapes**, not names ("duck typing")
- [ ] Index signatures `{ [key: string]: number }` vs `Record<string, number>`
- [ ] Nested object types; typing an array of objects
- [ ] **Team rule:** pick one style and be consistent (this guide: `type` for everything, `interface` OK for object shapes)

**Learn**
```ts
type WorkItem = {
  id: number;
  title: string;
  points: number;
};
interface Bug extends WorkItem {      // same idea with interface
  severity: 1 | 2 | 3;
}
type BugWithType = WorkItem & { severity: 1 | 2 | 3 };   // same idea with type

const w: WorkItem = { id: 1, title: "A", points: 3, colour: "red" };
//                                                  ^^^^^^ ❌ excess property check
```

**Try it:** Write `type User = { email: string; name: string; role: "admin" | "member" }`.
Create an object that has the right shape but was never declared as `User`, and pass it to a function that takes `User`. Does it compile? That's structural typing.

**⚠️ Watch out:** excess property checks only apply to **fresh object literals**. Assign the object
to a variable first and the extra key is silently allowed. Shapes are "at least these fields".

---

## P2-06 · Optional & readonly properties
**Cover**
- [ ] Optional property `assignee?: string` → its type is `string | undefined`
- [ ] `?` vs `| undefined` vs `| null`: three different meanings ("may be missing" / "present but empty" / "explicitly nothing")
- [ ] Reading optional properties forces you to handle `undefined` (`?.`, `??`, `if`)
- [ ] Optional parameters `(x?: number)` and default parameters `(x = 0)`
- [ ] `readonly` properties: can't be reassigned after creation
- [ ] `readonly` is **shallow** (like `Object.freeze`, P1-10) and **compile-time only**
- [ ] `Readonly<T>` utility (preview of P2-12)
- [ ] Why `id` should be `readonly`: ids never change

**Learn**
```ts
type WorkItem = {
  readonly id: number;
  title: string;
  assignee?: string;           // may be missing
};
function owner(item: WorkItem) {
  return item.assignee.toUpperCase();          // ❌ 'item.assignee' is possibly 'undefined'
  return item.assignee?.toUpperCase() ?? "UNASSIGNED";   // ✅
}
const w: WorkItem = { id: 1, title: "A" };
w.id = 2;                      // ❌ Cannot assign to 'id' because it is a read-only property
```

**Try it:** Your P1-16 `formatItem` crashed on items with no assignee. Type the parameter and
delete the `?.`. Read the error TS gives you: that's the crash, found before running.

**⚠️ Watch out:** in your P1 data you used `assignee: ""` then `null`. In TS, choose **one** meaning
and type it: `assignee?: string` (missing) or `assignee: string | null` (always present, maybe null). The DB in P6 will use `null`.

---

## P2-07 · Union & literal types ⭐
**Cover**
- [ ] Union `A | B`: a value that is **one of** several types
- [ ] Literal types: `"New"`, `1`, `true` as types
- [ ] Union of literals = a closed set of allowed values: `"New" | "Active" | "Resolved" | "Closed"`
- [ ] Deriving a union from an `as const` array (single source of truth for runtime list + type)
- [ ] With a union, you can only use members that **all** types have (then narrow: P2-08)
- [ ] `null` / `undefined` in unions: `string | null`
- [ ] Literal widening: `let s = "New"` widens to `string`; `const` or `as const` keeps it literal
- [ ] Template literal types: `` `BUG-${number}` `` (know they exist)

**Learn**
```ts
export const STATES = ["New", "Active", "Resolved", "Closed"] as const;
export type State = (typeof STATES)[number];
type Priority = 1 | 2 | 3 | 4;

function setState(state: State) { /* ... */ }
setState("Active");    // ✅
setState("Actve");     // ❌ typo caught: '"Actve"' is not assignable to type 'State'
setState("Fixed");     // ❌ you had this extra state in P1-16 data, and TS would reject it
```

**Try it:** Define `TYPES` and `WorkItemType` the same way. Then write `function isState(value: string): boolean`
using `STATES.includes(...)`. You'll hit an error. Read it, and come back to fix it properly in P2-08.

**⚠️ Watch out:** don't write the list twice (`type State = "New" | ...` **and** `const STATES = [...]`).
They'll drift apart. Write the array once with `as const` and derive the type.

---

## P2-08 · Narrowing: `typeof`, `in`, equality, `instanceof`, type guards
**Cover**
- [ ] What narrowing is: TS follows your `if`s and refines the type inside each branch
- [ ] `typeof x === "string"` (primitives)
- [ ] Truthiness narrowing (`if (x)`) and its trap: `0` and `""` are falsy (P1-11)
- [ ] Equality narrowing: `x === null`, `x === "New"`
- [ ] `"key" in obj` narrowing
- [ ] `instanceof` narrowing (classes, errors: `if (e instanceof HttpError)`)
- [ ] Early return narrows the rest of the function
- [ ] **User-defined type guards:** `function isState(v: string): v is State`
- [ ] Assertion functions: `asserts value is X` (know they exist)
- [ ] Control-flow analysis: hover a variable in different branches and watch its type change

**Learn**
```ts
function label(value: string | number) {
  if (typeof value === "number") return value.toFixed(0);   // here: number
  return value.toUpperCase();                                 // here: string
}

function isState(value: string): value is State {           // type guard
  return (STATES as readonly string[]).includes(value);
}
const input: string = "Active";
if (isState(input)) setState(input);                         // ✅ input is State here
```

**Try it:** Write `parsePriority(value: string | number): Priority | null`. Accept `"2"` and `2`,
reject `0`, `5`, `2.5`, `"abc"`. Hover inside each branch.

**⚠️ Watch out:** a type guard is a **promise you make** to TS. If the body of `isState` is wrong,
TS believes you anyway. Keep guards tiny and test them.

---

## P2-09 · Discriminated unions & exhaustive `switch` (`never`)
**Cover**
- [ ] A union of object types that share one literal field (the **discriminant**: usually `type` or `kind`)
- [ ] `switch (action.type)` narrows to the exact member in each `case`
- [ ] Modelling "one of several shapes" instead of one object with many optional fields
- [ ] The `Result` pattern: `{ ok: true; value: T } | { ok: false; errors: ... }`
- [ ] Exhaustiveness checking with `never`: `default: const _exhaustive: never = action;`
- [ ] What happens when you add a new member and forget a `case` (a compile error: that's the goal)
- [ ] Where this appears: React `useReducer` actions (P3-20), API responses, loading states (`idle | loading | success | error`)

**Learn**
```ts
type Action =
  | { type: "added"; item: WorkItem }
  | { type: "updated"; id: number; changes: Partial<WorkItem> }
  | { type: "removed"; id: number };

function reducer(items: WorkItem[], action: Action): WorkItem[] {
  switch (action.type) {
    case "added":   return [...items, action.item];            // action.item exists here
    case "updated": return items.map(/* ... action.changes */);
    case "removed": return items.filter((i) => i.id !== action.id);
    default: {
      const _exhaustive: never = action;   // ❌ compile error if a case is missing
      return items;
    }
  }
}
```

**Try it:** This is the P1-17 store reducer. Type it, then add `{ type: "cleared" }` to `Action` and watch the error appear in `default`.

**⚠️ Watch out:** `{ loading: boolean; data?: T; error?: string }` allows impossible states
(loading **and** error **and** data). A discriminated union makes impossible states impossible to write.

---

## P2-10 · Typing functions & callbacks
**Cover**
- [ ] Parameter types, return types, when to write the return type explicitly (exported/public functions: yes)
- [ ] Optional, default and rest parameters (`...ids: number[]`)
- [ ] Function **types**: `type Listener = (items: WorkItem[]) => void`
- [ ] Callback parameters: `(predicate: (item: WorkItem) => boolean)`
- [ ] `void` return: "I don't use the return value"
- [ ] Contextual typing: inline callbacks in `map`/`filter` get types for free
- [ ] Typing object destructuring in parameters: `({ id, title }: WorkItem)`
- [ ] Function overloads (know they exist; prefer unions)
- [ ] `this` parameter in functions (rare; know it exists)
- [ ] Method shorthand in types vs property function syntax

**Learn**
```ts
type Listener = (items: readonly WorkItem[]) => void;
type Unsubscribe = () => void;

function subscribe(listener: Listener): Unsubscribe { /* ... */ return () => {}; }

export function totalPoints(items: readonly WorkItem[]): number {
  return items.reduce((sum, item) => sum + item.points, 0);   // sum & item typed automatically
}
```

**Try it:** Write `countWhere(items: WorkItem[], predicate: (item: WorkItem) => boolean): number`.
Call it with an inline arrow and hover `item` inside it. You never typed it, so where did the type come from?

**⚠️ Watch out:** declaring a return type turns a **missing `return`** into a compile error.
You had a missing return 3 times in P1-16 (`removeItem`, `totalPoints`, `sortByPriority`).

---

## P2-11 · Generics ⭐
**Cover**
- [ ] The problem: one function, many types, without `any`
- [ ] Type parameters `<T>`: a "variable" for a type
- [ ] Inference of `T` from arguments (you rarely write `<T>` when calling)
- [ ] Generic functions: `first<T>(arr: T[]): T | undefined`
- [ ] Generic types: `type ApiResponse<T> = { data: T; status: number }`
- [ ] Constraints: `<T extends { id: number }>`
- [ ] `keyof` and `<K extends keyof T>`: a key that must exist on `T`
- [ ] Indexed access types `T[K]`
- [ ] Default type parameters `<T = unknown>`
- [ ] Generics you already use: `Array<T>`, `Promise<T>`, `Record<K, V>`, and soon `useState<T>`
- [ ] When **not** to use generics: if `T` appears only once, you don't need it

**Learn**
```ts
function getById<T extends { id: number }>(items: readonly T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}
getById(workItems, 3);   // T = WorkItem → returns WorkItem | undefined
getById(users, 3);       // T = User → works for any type with an id

function groupBy<T, K extends PropertyKey>(items: readonly T[], getKey: (item: T) => K): Record<K, T[]> {
  // your turn
}
```

**Try it:** Implement `groupBy`. Then rewrite your `groupByAssignee` and `countByState` using it.
One generic function replaces two specific ones.

**⚠️ Watch out:** `<T>` with no constraint means "could be anything", so you can't read `item.id`.
If you need a property, say so with `extends`.

---

## P2-12 · Utility types: `Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `Record`, and more
**Cover**
- [ ] `Partial<T>`: all optional (perfect for "changes" in `updateItem`)
- [ ] `Required<T>`: all required
- [ ] `Readonly<T>`: all readonly (shallow)
- [ ] `Pick<T, "a" | "b">`: keep some keys
- [ ] `Omit<T, "id">`: drop some keys (perfect for "new item before the server gives it an id")
- [ ] `Record<K, V>`: an object with keys `K` and values `V` (`Record<State, number>`)
- [ ] `ReturnType<typeof fn>`, `Parameters<typeof fn>`, `Awaited<T>`
- [ ] `NonNullable<T>`, `Exclude<U, X>`, `Extract<U, X>`
- [ ] **Combining them:** `Partial<Omit<WorkItem, "id">>`
- [ ] Deriving types from one source type instead of copy-pasting shapes
- [ ] `typeof` / `keyof typeof` on values (types from runtime objects)

**Learn**
```ts
type NewWorkItem     = Omit<WorkItem, "id">;                 // what the user submits
type WorkItemChanges = Partial<Omit<WorkItem, "id">>;        // what an update may contain
type CountByState    = Record<State, number>;                // { New: number; Active: number; ... }
type ItemPreview     = Pick<WorkItem, "id" | "title" | "state">;
```

**Try it:** Type all P1-16 function signatures using **only** `WorkItem` + utility types. No new hand-written object types.

**⚠️ Watch out:** `Record<State, number>` requires **all** keys. An empty `{}` doesn't fit, which is
correct, because your `countByState` should return 0 for missing states. Use `Partial<Record<...>>` if keys can be missing.

---

## P2-13 · `any` vs `unknown`, type assertions (`as`), and data from outside
**Cover**
- [ ] `any`: switches the checker off for that value and **spreads** silently to everything it touches
- [ ] `unknown`: "could be anything, prove it before you use it" (you must narrow first)
- [ ] `JSON.parse` returns `any`: why that's dangerous
- [ ] Type assertions `value as WorkItem`: you **tell** TS, it doesn't check
- [ ] Non-null assertion `value!`: same risk
- [ ] `as const` is not an assertion in the dangerous sense (it only narrows literals)
- [ ] `satisfies`: check a value matches a type **without** changing its inferred type
- [ ] **Validation at the boundary:** turn `unknown` into a real type with a check (preview of Zod, P5-07)
- [ ] `catch (e)` gives `e: unknown`: narrow with `instanceof Error`
- [ ] Lint rule `no-explicit-any` and why teams enforce it

**Learn**
```ts
const raw: unknown = JSON.parse(text);
raw.title;                                   // ❌ 'raw' is of type 'unknown'
const item = raw as WorkItem;                // compiles... but nothing was checked! 😱

function isWorkItem(v: unknown): v is WorkItem {
  return typeof v === "object" && v !== null
    && "id" in v && typeof v.id === "number"
    && "title" in v && typeof v.title === "string";
}
if (isWorkItem(raw)) raw.title;              // ✅ checked, then used

const TRANSITIONS = { New: ["Active"], /* ... */ } satisfies Record<State, State[]>;
```

**Try it:** Parse `'{"id":"08","title":"Modal"}'` with `as WorkItem` and print `item.id + 1`. Then use a type guard instead.
This is why P1-17's `validateWorkItem` exists, and why the server must validate even when the client is TS.

**⚠️ Watch out:** every `as` is a place where you might be lying to the compiler. In reviews,
each one needs a reason. `catch (e: any)` is the most common bad habit: don't.

---

## P2-14 · Enums vs union types
**Cover**
- [ ] Numeric enums, string enums, `const enum`
- [ ] Enums **generate runtime code** (an object): unlike almost every other TS feature
- [ ] Numeric enum pitfalls: reverse mapping, any number is accepted in some cases
- [ ] Union of string literals + `as const` object/array: the modern alternative
- [ ] `erasableSyntaxOnly` / Node's built-in type stripping don't support enums (why that matters in 2026)
- [ ] When enums are still fine (existing codebases, C#/Java-style teams)
- [ ] **Decision for this project:** unions + `as const` (and why)

**Learn**
```ts
// Enum style
enum StateEnum { New = "New", Active = "Active" }
// Union style (what we'll use)
const STATES = ["New", "Active", "Resolved", "Closed"] as const;
type State = (typeof STATES)[number];

// Object style, when you need a label per value
const PRIORITY_LABEL = { 1: "Critical", 2: "High", 3: "Medium", 4: "Low" } as const satisfies Record<Priority, string>;
```

**Try it:** Write both versions of `State`. Compile the enum one with `npx tsc --outDir out` (temporarily remove `noEmit`) and read the generated JS. Compare it to the union version, which generates nothing.

**⚠️ Watch out:** coming from C#/Java, enums feel natural. In modern TS, unions are simpler,
need no imports at call sites (`"Active"` just works), and match JSON from the API directly.

---

## P2-15 · Typing async code: `Promise<T>`
**Cover**
- [ ] An `async` function always returns `Promise<T>`, even if you `return 5`
- [ ] Annotating: `async function getItems(): Promise<WorkItem[]>`
- [ ] `await` unwraps `Promise<T>` to `T`; `Awaited<T>`
- [ ] `Promise.all([a, b])` returns a **tuple** of results: `[WorkItem[], User[]]`
- [ ] `Promise.allSettled` result types (`status: "fulfilled" | "rejected"`: a discriminated union!)
- [ ] Typing `fetch`: `res.json()` returns `Promise<any>`: why, and what to do (`unknown` + validation)
- [ ] Custom error classes and `catch (e: unknown)` + `instanceof`
- [ ] Floating promises (forgotten `await`) and the lint rule `no-floating-promises`
- [ ] Generic API helper: `request<T>(path): Promise<T>`, and its honesty problem (P2-13)

**Learn**
```ts
class HttpError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

async function request<T>(path: string): Promise<T> {
  const res = await fakeFetch(path);
  if (!res.ok) throw new HttpError(res.status, `Request failed: ${path}`);
  return (await res.json()) as T;     // ⚠️ an assertion: the server could send anything
}

const [items, users] = await Promise.all([request<WorkItem[]>("/items"), request<User[]>("/users")]);
//      ^? WorkItem[]  ^? User[]
```

**Try it:** Type the `apiClient.js` from P1-17 (or a small version of it). Then remove one `await`
and look at which line TS complains about, and what the type of the variable became.

**⚠️ Watch out:** `request<T>` lets the **caller** pick `T`, but nothing checks the response really is
`T`. It's convenient, not safe. Real safety = validate the JSON (Zod in P5).

---

## P2-16 · 🏁 Mini-project: convert the toolkit to TypeScript + workflow rules

**Why this project:** you already know what the code should do. The only new thing is the types.
You'll see TS catch the bugs you fixed by hand in P1-16. This typed toolkit is the code you'll
copy into `client/` in P3 and `server/` in P5.

**Rules:** write it yourself. Don't use `any`. Every `as` needs a comment explaining why it's safe.

### Folder
```
learning/p2-typescript/toolkit/
├── types.ts          all types, derived from as const arrays
├── data.ts           sample data, typed
├── workItems.ts      the 14 P1-16 functions + new ones, fully typed
├── validation.ts     validateWorkItem(input: unknown): Result<NewWorkItem, Errors>
└── main.ts           console.assert checks + @ts-expect-error checks
```
Run: `npx tsx toolkit/main.ts` · Check: `npm run check` → **0 errors**

### Step 1 · `types.ts`
| Type | Built from | Concept |
|---|---|---|
| `TYPES`, `STATES` | `as const` arrays | P2-04, P2-07 |
| `WorkItemType`, `State` | `(typeof X)[number]` | P2-07 |
| `Priority` | `1 \| 2 \| 3 \| 4` | literal union |
| `WorkItem` | `readonly id`, optional `assignee` (choose: `?` or `\| null`) | P2-05, P2-06 |
| `NewWorkItem` | `Omit<WorkItem, "id">` | P2-12 |
| `WorkItemChanges` | `Partial<...>` of what may change (should `id` be allowed?) | P2-12 |
| `Criteria` | which fields can `filterBy` use? | P2-12 |
| `Result<T, E>` | `{ ok: true; value: T } \| { ok: false; error: E }` | P2-09, P2-11 |
| `TRANSITIONS` | `satisfies Record<State, readonly State[]>` | P2-13 |

### Step 2 · `workItems.ts`: type every P1-16 function
Same behaviour as P1-16. Every parameter and return type written out. Inputs are `readonly WorkItem[]`.
Then add:

| # | New function | Concept |
|---|---|---|
| 15 | `groupBy<T, K extends PropertyKey>(items, getKey)` | generics. Rewrite `groupByAssignee` with it |
| 16 | `countByState(items): Record<State, number>` | must return **all 4** states, 0 when empty |
| 17 | `sortBy<T>(items, key: keyof T, direction?: "asc" \| "desc")` | `keyof`, default params |
| 18 | `isState(value: string): value is State` | type guard |
| 19 | `changeState(items, id, to): Result<WorkItem[], TransitionError>` | return a `Result` instead of throwing. Compare both styles |

### Step 3 · `validation.ts`
Port P1-17's `validateWorkItem`, but the input is `unknown` (data from outside). Return `Result<NewWorkItem, Record<string, string>>`.
You'll need narrowing on every field: `typeof`, `Array.isArray`, your `isState` guard.

### Step 4 · `main.ts`: two kinds of tests
1. **Runtime tests:** the same `console.assert` checks as P1-16 (copy them, fix the types).
2. **Compile-time tests:** lines that **must not compile**, marked with `// @ts-expect-error`.
   If the line ever *does* compile, `tsc` reports the unused directive. So these are real tests:
```ts
// @ts-expect-error  ids are numbers, not strings (the P1-16 "08" bug)
getById(workItems, "08");
// @ts-expect-error  "Fixed" is not a State
changeState(workItems, 1, "Fixed");
// @ts-expect-error  property is lowercase (the P1-16 "Priority" bug)
workItems[0].Priority;
```
Write **at least 8** of these, one for each bug class TS prevents: wrong id type, unknown state, typo in field name,
missing required field, assigning to `readonly id`, `push` on a readonly array, forgetting to handle `undefined` from `getById`, wrong callback type.

### Done when
- [ ] `npm run check` → 0 errors, and `npx tsx toolkit/main.ts` → no assert failures
- [ ] No `any` anywhere (search for it). Every `as` has a comment
- [ ] `STATES`, `TYPES`, priorities are each written **once**; all types derived from them
- [ ] Hovering any function in VS Code shows a clear, useful signature
- [ ] You can answer your P2-01 "would TS have caught it?" list with real evidence from `@ts-expect-error` lines

✅ Commit, then tell Claude **"done P2-16"**.

**Bonus (optional, big):** convert P1-17 (the board service) to TS. The store becomes a generic
`Store<State, Action>`: almost exactly how Redux and `useReducer` are typed.

---

### Phase 2 check yourself
1. Does TypeScript make `JSON.parse` safe? Why not, and what does?
2. `type` vs `interface`: when would you pick each?
3. Why is `unknown` safer than `any`? What must you do before using an `unknown` value?
4. What does `never` in a `default:` branch buy you?
5. Write `Partial<Omit<WorkItem, "id">>` from memory and explain each part.
6. Why does `tsx file.ts` run code that has type errors?
7. What does `useState<WorkItem[]>([])` mean, now that you know generics?
