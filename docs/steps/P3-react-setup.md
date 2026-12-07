# P3-02: Scaffold React + TypeScript with Vite

**Prerequisites:** P0 (Node works), P1 (JavaScript) and P2 (TypeScript) are done.
**Goal:** a running React + TS app, and an understanding of *every* file in it.
**Time:** 2–3 hours if you do the "Why" and "Check yourself" parts properly. Don't skip them.

---

## Part B: Scaffold with Vite

From the repo root `d:\Tut\TaskManager_Tool`:

```powershell
npm create vite@latest client -- --template react-ts
# "Current directory is not empty" → choose "Ignore files and continue"
cd client
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173). Edit `src/App.tsx`, save, and watch
the browser update without a reload. That's **HMR (Hot Module Replacement)**.

**Why Vite and not Create React App?** CRA is deprecated. Vite serves your source files as
native ES modules during development (no bundling, so it starts almost instantly) and uses
Rollup to create an optimized bundle for production.

**What does `--` do?** It tells npm "the arguments after this go to the `create-vite`
tool, not to npm itself".

---

## Part C: Understand every generated file

Open each file and make sure you can explain it. This is the most important part of the step.

| File | What it is | Why it exists |
|---|---|---|
| `package.json` | Project manifest: name, scripts, dependencies | `npm run dev` looks up `scripts.dev`. `dependencies` ship to users. `devDependencies` are build-time only. |
| `package-lock.json` | Exact resolved version of every package (including nested ones) | **Reproducible installs.** Always commit it. `npm ci` installs exactly what's in it. |
| `node_modules/` | Installed packages | Never commit it (it's in `.gitignore`). |
| `index.html` | The entry point Vite serves | It's the real entry. Notice `<div id="root">` and `<script type="module" src="/src/main.tsx">`. |
| `src/main.tsx` | Bootstraps React into `#root` | `createRoot(...).render(<App/>)`. `StrictMode` renders components twice in dev to expose bugs. |
| `src/App.tsx` | Your root component | A function that returns JSX. |
| `vite.config.ts` | Build config | The React plugin adds JSX transform and Fast Refresh. |
| `tsconfig.json` / `tsconfig.app.json` / `tsconfig.node.json` | TypeScript settings | Split because app code runs in the **browser** and `vite.config.ts` runs in **Node**: they have different global types. |
| `eslint.config.js` | Lint rules | Catches bugs TypeScript can't, such as wrong hook usage (`react-hooks` plugin). |
| `public/` | Files copied as-is (favicon) | Not processed by the bundler. |
| `src/assets/` | Imported assets | Processed by the bundler: hashed filenames for caching. |

### Look closely at `tsconfig.app.json`
Find these and look each one up in the TS docs (typescriptlang.org/tsconfig):
- `"strict": true` → **Keep it on, always.** It enables `strictNullChecks`, which makes TS
  force you to handle `undefined`/`null`, the source of a huge share of runtime crashes.
- `"noUnusedLocals"`, `"noUnusedParameters"` → keep code clean.
- `"noEmit": true` → TS only *type-checks*. Vite (esbuild) does the actual compiling.
  That's why `npm run build` runs `tsc -b && vite build`: type-check first, then bundle.
- `"jsx": "react-jsx"` → the new JSX transform, so you don't need `import React` in every file.

---

## Part D: Clean up and write your first component

1. Delete the demo content in `App.tsx`, `App.css`, and the counter. Keep `index.css` but empty it.
2. Create `src/types/workItem.ts`. Write the type **yourself** using the domain model in
   [../02-architecture.md](../02-architecture.md#2-domain-model-what-the-app-is-about).
   Hints:
   - Use **string literal unions** for type and state:
     `type WorkItemState = 'New' | 'Active' | 'Resolved' | 'Closed';`
   - Use `interface WorkItem { id: number; title: string; ... }`
   - Which fields are optional? Use `assignee?: string`. Why is it optional?
3. Create `src/data/mockWorkItems.ts`: an array of 5–6 `WorkItem`s (mix of types and states).
4. Create `src/components/WorkItemCard.tsx` that receives **one** work item as a prop and
   shows the title, type, state and assignee. Type the props:
   ```tsx
   type WorkItemCardProps = { item: WorkItem };
   export function WorkItemCard({ item }: WorkItemCardProps) { /* ... */ }
   ```
5. In `App.tsx`, `.map()` over the mock data and render a `WorkItemCard` for each item.

### Break it on purpose (learn from the errors)
- Put `state: 'Done'` in mock data → read the TS error. *This is why unions beat `string`.*
- Remove the `key` prop in your `.map()` → read the browser console warning. Then research:
  why is `key={index}` a bad idea when items can be reordered or deleted?
- Pass `<WorkItemCard />` with no prop → read the error.
- Set `assignee` as optional and render `item.assignee.toUpperCase()` → what does strict mode say?

---

## Part E: Commit

```powershell
cd ..
git add .
git commit -m "Scaffold React+TS client with Vite; add WorkItem type and card list"
```

**Why small commits?** You can review each one, revert it on its own, and the history reads
like a story. A good message says *what* changed and *why*.

---

## ✅ Check yourself (answer without looking)
1. What's the difference between `dependencies` and `devDependencies`? Is TypeScript in the browser at runtime?
2. Why commit `package-lock.json`? When do you use `npm ci` instead of `npm install`?
3. What does `tsc` do in `npm run build` if Vite already compiles TS?
4. Why are there separate tsconfigs for app code and `vite.config.ts`?
5. What's the advantage of `'New' | 'Active'` over `string`?
6. `type` vs `interface`: when would you pick each? (Research this. There's no single right answer.)
7. Why does React need `key` on list items?
8. Why does `StrictMode` render twice in development, and does it affect production?

When you can answer all 8, tell Claude **"done P3-02"** and paste your `workItem.ts` and
`WorkItemCard.tsx` for a code review. Part D is a preview of P3-04 to P3-08, which the full P3 guide
covers in depth.
