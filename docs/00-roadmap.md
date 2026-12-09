# Learning Roadmap: Basic → Master

📊 **Track your progress:** open [../progress/index.html](../progress/index.html) in your browser.
Every concept below is a task there with an ID like `P2-07`.

Because TypeScript and React are new to you, the plan builds **foundations first**:
JavaScript → TypeScript → React → the real app → backend → database → security → deployment.
Every concept is practiced on the same domain (work items), so everything you learn feeds
the final app.

| Phase | Topic | Where you write code | Outcome |
|---|---|---|---|
| **P0** | Setup & tools (Node, VS Code, Git) | — | Working dev environment, first commit |
| **P1** | Modern JavaScript essentials | `learning/p1-javascript/` | Can read and write modern JS that React relies on |
| **P2** | TypeScript fundamentals | `learning/p2-typescript/` | A typed `WorkItem` domain module with workflow rules |
| **P3** | React fundamentals: components, props, state, hooks | `learning/p3-react/` → then `client/` | Work-item list with create/edit/delete/filter |
| **P4** | Building the tracker UI | `client/` | Routing, Kanban board, drag & drop, tests, performance |
| **P5** | Node.js + REST API (Express + TS) | `learning/p5-node/` → then `server/` | Layered API, validation, error handling, React connected |
| **P6** | PostgreSQL & data design | `learning/p6-sql/` → then `server/db/` | Real schema, migrations, optimized queries |
| **P7** | Authentication & security | everywhere | Login, roles, OWASP hardening |
| **P8** | Deployment & DevOps | Docker, CI | Live app on the internet |
| **P9** | Mastery topics | — | Real-time, caching, jobs, search, system design |

## How each step works
1. Open the phase guide in [steps/](steps/). Each concept has **Learn → Example → Try it → Check yourself**.
2. Type the code yourself in the folder listed above. Don't copy-paste.
3. Tell Claude: **"done P1-05"** and share your code or answers. Claude reviews it and ticks the
   task in the tracker with today's date.
4. Commit after each concept or small group of concepts.

## Phase guides
| Phase | Guide | Status |
|---|---|---|
| P0 | [steps/P0-setup.md](steps/P0-setup.md) | ✅ ready |
| P1 | [steps/P1-javascript.md](steps/P1-javascript.md) | ✅ ready |
| P2 | `steps/P2-typescript.md` | written when you finish P1 |
| P3 | [steps/P3-react-setup.md](steps/P3-react-setup.md) (P3-02) | partial: the rest is written when you reach it |
| P4–P9 | — | written one phase at a time, adapted to your progress |

> **Why aren't all guides written now?** Each guide is tailored to what you struggled with in
> the previous phase. Mistakes you make in P1 will shape the examples in P2.

### Rules for learning
1. **Type it yourself.** Your fingers learn too.
2. **Break it on purpose.** Read every error message carefully. Errors are your teachers.
3. **Commit after each step** with a message that says *what* changed and *why*.
4. **Write down decisions** as an ADR in `docs/adr/` whenever you choose between options.
