# P1-16 Project Guide: Work-Item Toolkit

This guide tells you **what** to build, in what order, and how to check it. It gives hints, not solutions.
The full spec is in [docs/steps/P1-javascript.md](../../../docs/steps/P1-javascript.md), under "P1-16".

## 1. What you are building

A small set of functions that manage work items (tasks, bugs, features): add, update, delete, search, filter,
report, and move through a workflow. There is no UI, server or database yet.

You will reuse this code later:

| Phase | What happens to it |
|---|---|
| P2 | You convert it to TypeScript |
| P3 | The functions become React state updates |
| P5 | The logic moves into your Node API |

| File | Its one job |
|---|---|
| `data.js` | Sample data and constants |
| `workItems.js` | The functions. They never print and never change their input |
| `main.js` | Calls every function, prints results, checks them |

Run it from the project root:

```
node learning/p1-javascript/toolkit/main.js
```

## 2. Where you are now

| Part | Status |
|---|---|
| `package.json` | ✅ Done |
| `data.js` | 🟡 Good start, the data shape needs fixing |
| `addItem` | 🟡 Logic is correct, not exported |
| `updateItem` | 🟡 Logic works, small cleanup, not exported |
| `removeItem` | 🔴 Has a bug |
| Functions 4 to 14 | ⬜ Not started |
| `main.js` | ⬜ Empty |

Your use of spread in `addItem`, and `map` + spread in `updateItem`, is the right immutable approach.

## 3. Fix these first

Do this before writing new functions, because later functions depend on it.

### In `data.js`

- [ ] **Numbers are stored as strings.** `id`, `Priority` and `Points` are in quotes. If you add up your points today,
      you get `"05352830585"` instead of a total. *Why does `+` do that?*
- [ ] **Property names.** Use `priority` and `points` (lowercase), as in the spec. JavaScript is case-sensitive,
      so `item.points` is currently `undefined`.
- [ ] **No unassigned items.** Remove the `assignee` property completely from 2 items. Don't set it to `""`.
      *Would `??` catch an empty string?*
- [ ] **Array name.** `WORKITMES` has a typo. The spec calls it `workItems`.
- [ ] **`STATES` has extra values.** The spec uses only New, Active, Resolved and Closed. Remove `Fixed` and `Removed`
      for now, since they have no workflow rules. (`Removed` is in the architecture doc, so it may come back later.)
- [ ] **`PRIORITY` is inconsistent.** It is an array of objects, and the last object holds two entries. It also has the
      typo "Criticle". The spec doesn't need it, so you can delete it. If you keep it, *how would you look up the
      label for priority 2? What structure makes that easiest?*
- [ ] **Assignee (optional).** The spec uses names like `"Sandeep"`. Emails work too, but they will appear in your
      printed output.

Having 10 items instead of 8 is fine.

### In `workItems.js`

- [ ] **The import crashes** with `ERR_MODULE_NOT_FOUND`. There are two problems on that line: the file path, and the
      import style compared with how `data.js` exports. Compare it with your working `12-Import.js`.
- [ ] **Do you need that import at all?** Every function receives `items` as a parameter. *What does a function lose
      if it reads the data directly instead?*
- [ ] **`removeItem` gives back `undefined`.** You calculate the new list, but then what?
- [ ] **`updateItem` uses `==`.** Use `===`. This only works once your ids are numbers. *Why?*
- [ ] **Nothing is exported**, so `main.js` can't use any of it. Use named exports only.

**Checkpoint:** `node learning/p1-javascript/toolkit/workItems.js` runs with no error and prints nothing.
Commit here.

## 4. Build the functions, in small groups

For each function, work in this loop:

1. Write the expected answer by hand.
2. Write the function.
3. Call and check it in `main.js`.
4. Run it. Move on only when it passes.

### Group A: Create, read, update, delete

| # | Function | Returns | Hint |
|---|---|---|---|
| 1 | `addItem(items, newItem)` | New array, item at the end | Already written |
| 2 | `updateItem(items, id, changes)` | New array, one item merged with `changes` | Already written |
| 3 | `removeItem(items, id)` | New array without that item | Fix it |
| 4 | `getById(items, id)` | The item, or `undefined` | Which array method returns one element, not an array? |

**Test:** update and remove an id that doesn't exist, such as `999`. You should get all the items back, with no crash.

### Group B: Finding items

| # | Function | Returns | Hint |
|---|---|---|---|
| 5 | `filterBy(items, criteria)` | Items matching **all** criteria given | For each criterion: "it was not given, **or** it matches" |
| 6 | `search(items, text)` | Items whose title **or** any tag contains `text` | Put both sides in the same case. `some` helps with tags |

`criteria` is an object like `{ state: "Active", type: "Bug" }`.

**Test:**
- `filterBy(items, {})` and `filterBy(items, { assignee: undefined })` both return all items.
- `search(items, "LOGIN")` finds "Fix login validation issue".
- `search(items, "")` returns all items.

### Group C: Reports

| # | Function | Returns | Hint |
|---|---|---|---|
| 7 | `totalPoints(items)` | A number | `reduce`. What start value makes `[]` return `0`? |
| 8 | `countByState(items)` | `{ New: 4, Active: 4, ... }` | Same pattern as your fruit counter in `09-Reduce_Sort.js` |
| 9 | `sortByPriority(items)` | New array: priority 1 first, then lowest id | `sort` changes the original. If priorities are equal, what do you compare next? |
| 10 | `groupByAssignee(items)` | `{ Sandeep: [...], Unassigned: [...] }` | Like `countByState`, but each value is an array |
| 11 | `formatItem(item)` | `"BUG-007 [Active] P1 Login fails · Sandeep"` | `toUpperCase`, `padStart`. `padStart` is a string method, so what must you do to a number first? |

**Test:**
- `totalPoints([])` is `0` and `countByState([])` is `{}`.
- Your 2 unassigned items appear under `"Unassigned"`, and `formatItem` doesn't print "undefined" for them.
- `workItems` is still in its original order after `sortByPriority`.

### Group D: Workflow rules (bonus, but do it)

Your API will enforce these same rules later.

```
New ⇄ Active ⇄ Resolved → Closed
```

| # | Function | Does | Hint |
|---|---|---|---|
| 12 | `canTransition(from, to)` | `true` if the move is allowed, otherwise `false` | Store the rules as an object (state → allowed next states), not a chain of `if`s |
| 13 | `changeState(items, id, newState)` | New array with the state changed, or throws `InvalidTransitionError` | Reuse `getById`, `canTransition` and `updateItem`. Your `NotFoundError` in `13-Classes.js` shows the error pattern |
| 14 | `nextId(items)` | Highest id + 1 | What does `Math.max()` return with no arguments? `nextId([])` should be `1` |

**Test:**
- `canTransition("New", "Closed")` and `canTransition("Banana", "New")` are both `false`.
- **Decide:** what should `changeState` do if the id doesn't exist? The spec doesn't say. Pick a behaviour and be ready
  to explain it.

The concept notes page contains a full answer for `canTransition`. Try it yourself before you look.

## 5. Build `main.js`

Start this file with Group A and let it grow. Don't leave it until the end. Structure it like this:

1. Import the data and the functions.
2. Take a snapshot of `workItems` with `JSON.stringify`, before calling anything.
3. For each function, print a labelled result and check it with `console.assert`.
4. Try a forbidden `changeState` inside `try/catch` and print the error message.
5. Compare `workItems` with the snapshot, to prove nothing changed the original.

Things to know:
- `console.assert` prints **only when a check fails**. No assertion message means it passed.
- Break one expected value on purpose, once, to confirm your checks really run.
- `===` on two arrays or objects compares references (P1-02), so it is `false` even when the contents match.
  Compare a length, an id, or the `JSON.stringify` of both.

## 6. Finished when

- [ ] All 14 functions work, and `main.js` runs with no failed assertions
- [ ] The immutability check passes
- [ ] `workItems.js` has no `console.log`, and no `push`, `splice` or `sort` on the **input**
- [ ] `const` by default, `===` only, named exports only
- [ ] `item` means one, `items` means many, and function names are verbs
- [ ] No function is longer than about 10 lines
- [ ] Formatting is consistent (spaces around `=`, semicolons)

Commit after each group with a clear message, for example `P1-16: add search and filterBy`.

## 7. When you get stuck

1. Read the first line of the error and find the file and line number.
2. Print the value you are unsure about, and its `typeof`.
3. Look at your own exercise file for that concept.
4. After 20 minutes, ask for a **hint**. Say what you expected, what happened, and what you tried.

## 8. Questions to prepare for the review

These also come up in junior interviews:

1. What is a pure function, and why is it easier to test?
2. Why does `updateItem` return a new array instead of changing the item?
3. Why use `??` and not `||` when a value can be `0`?
4. Why does `sort` need a copy first?
5. Why does `changeState` throw an error instead of returning `false`?

When everything in section 6 is ticked, say **"done P1-16"** for a code review. Next is P2: TypeScript.
