# learning/: concept exercises for every phase

Small, throwaway practice files: one concept, one file. Break things here freely.
**The real app is NOT built here.** It lives in `client/` (React) and `server/` (API + DB).

| Rule of thumb | Where it goes |
|---|---|
| "I'm trying out a concept" (closures, generics, the event loop, a SQL join) | `learning/pX-.../` |
| "This becomes part of the tracker app" | `client/` or `server/` |

```
learning/
├── p0-setup/          hello.js
├── p1-javascript/     01-variables.js, 02-references.js, ... toolkit/   → node learning/p1-javascript/<file>.js
├── p2-typescript/     01-basics.ts, ... toolkit/                       → npx tsx learning/p2-typescript/<file>.ts
├── p3-react/          Small React demos (a separate Vite sandbox, set up in P3)
├── p5-node/           Event loop, http module, Express experiments
├── p6-sql/            Practice .sql queries: joins, indexes, EXPLAIN
├── p7-security/       Try hashing, JWT and SQL injection on purpose, safely
└── p8-devops/         Dockerfile and GitHub Actions experiments
```
Create each phase folder when you reach it. P4 and P9 are done directly in the app.

**Naming:** prefix files with the concept number (`07-spread-rest.js`), so they sort in the
same order as the tracker.

Commit this folder too. Seeing how your code improved over time is motivating.
