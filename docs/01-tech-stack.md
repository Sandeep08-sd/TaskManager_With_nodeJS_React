# Choosing a Tech Stack

## The questions a senior engineer asks *before* picking a tool

1. **What problem am I solving?** A CRUD-heavy app with relational data (like this one) has
   different needs than a chat app or an analytics pipeline.
2. **Team skills and hiring.** The best stack is often the one your team already knows.
   Popular tools are easier to hire for, and you find answers on Stack Overflow faster.
3. **Ecosystem & maturity.** Is it maintained? How many open issues? How often do breaking
   changes land? Is it backed by a company or community that will still exist in 5 years?
4. **Fit for the data.** Relational data with many links (projects ↔ items ↔ users ↔ sprints)
   belongs in a relational database. Don't choose MongoDB just because it's "easy".
5. **Operational cost.** Who runs it at 3 AM? Managed services cost money but save time.
6. **Performance needs, realistically.** Most apps never reach the scale where a language's
   raw speed matters. The database and the network usually are the bottleneck.
7. **Lock-in & exit cost.** How hard would it be to replace this tool later?
8. **Security track record.** Look at its CVE history and how quickly they patch.

## Our choices and why

| Layer | Choice | Why | Alternatives worth knowing |
|---|---|---|---|
| Language | **TypeScript** everywhere | One language for front and back end. Types catch bugs at compile time and act as documentation. You can share types between client and server. | Plain JS (faster to start, harder to keep correct as it grows) |
| UI | **React** | Largest ecosystem and job market. Component model. | Vue (simpler), Svelte (less boilerplate), Angular (all-in-one, common in enterprises) |
| Build tool | **Vite** | Very fast dev server, simple config. Create React App is deprecated. | Next.js (adds server rendering and routing; learn it after you know plain React) |
| API runtime | **Node.js (LTS version)** | Same language as the frontend, great at I/O-heavy work like APIs. | .NET (you may know it, and it's excellent), Go, Java/Spring |
| API framework | **Express** (learn it first) | Minimal, so you learn what the middleware layer actually does. | Fastify (faster, has built-in schemas), NestJS (structured, Angular-like) |
| Database | **PostgreSQL** | ACID transactions, strong relational model, JSONB when you need flexibility, recursive CTEs for item hierarchies, free. | MySQL, SQL Server, MongoDB (wrong fit for this data) |
| Validation | **Zod** | One schema gives you runtime validation *and* a TS type. | Joi, Yup, class-validator |

> **Always use the LTS (Long Term Support) version of Node.js** for real projects.
> Even-numbered versions (22, 24, 26) become LTS. Odd versions are short-lived.

## Red flags when evaluating a library
- Last commit was more than a year ago, or there's a single maintainer and no activity
- Huge bundle size for a small feature (check on bundlephobia.com)
- No TypeScript types
- You're adding it to save 10 lines of code. Every dependency is code you don't control,
  and it's a supply-chain risk.
