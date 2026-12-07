# ADR 0001: Keep client and server in one repository (monorepo)

**Status:** Accepted
**Date:** 2026-12-06

## Context
The app has a React frontend and a Node API. They can live in one repo or two.

## Decision
One repository with `client/` and `server/` folders, each with its own `package.json`.

## Consequences
- ✅ One clone, one PR can change the API and the UI together. History stays in sync.
- ✅ It's easy to share TypeScript types later (an optional `shared/` package).
- ❌ CI must be smart enough to build only what changed (solved later with path filters).
- ❌ Teams that deploy independently at large scale sometimes prefer separate repos.

---
*What's an ADR?* An Architecture Decision Record is a short note explaining **why** a
decision was made. Six months from now, "why did we do it this way?" has a written answer.
Template: Context → Decision → Consequences. Write one for every significant choice you make.
