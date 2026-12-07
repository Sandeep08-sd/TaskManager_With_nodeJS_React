# Architecture

## 1. High-level view

```
 Browser                      Server                          Database
┌──────────────┐  HTTPS/JSON  ┌──────────────────────────┐  SQL  ┌────────────┐
│ React SPA    │ ───────────▶ │ Express API              │ ────▶ │ PostgreSQL │
│ (static files│ ◀─────────── │ routes → controllers →   │ ◀──── │            │
│  on a CDN)   │              │ services → repositories  │ pool  │            │
└──────────────┘              └──────────────────────────┘       └────────────┘
```

**Why this split?** The frontend is just static files, so it's cheap to host and cache on a
CDN. The API is stateless (no user state kept in server memory), so you can run more copies
when traffic grows. The database is the single source of truth.

## 2. Domain model (what the app is about)

Modeled after Azure DevOps / Jira:

```
Organization 1──* Project 1──* WorkItem *──1 User (assignee)
                     │              │
                     │              ├── parent_id → WorkItem   (Epic → Feature → Story → Task)
                     │              ├── 1──* Comment
                     │              └── 1──* WorkItemHistory   (audit trail: who changed what, when)
                     ├── 1──* Sprint/Iteration
                     └── *──* User via ProjectMember (role: admin | member | viewer)
```

- **WorkItem type:** `Epic | Feature | UserStory | Task | Bug`
- **WorkItem state (workflow):** `New → Active → Resolved → Closed` (plus `Removed`)
- **Priority:** 1–4. **Effort:** story points. Also tags, start/due dates.

You'll design the tables properly in Phase 6. The TypeScript types you write in P2 come
from this model.

## 3. Backend layering (Phase 5)

| Layer | Responsibility | Must NOT |
|---|---|---|
| **Route** | Map URL + HTTP verb to a controller, attach middleware (auth, validation) | contain logic |
| **Controller** | Read the request, call the service, shape the HTTP response | touch SQL |
| **Service** | Business rules ("a Task can't be the parent of an Epic") | know about `req`/`res` |
| **Repository** | Data access: SQL queries | contain business rules |

**Why layers?** Each one can be tested and changed independently. You can switch from
Express to Fastify without touching business rules, and test a service without a database.

## 4. Frontend structure (Phase 4): feature-based, not type-based

```
client/src/
├── app/            App shell: providers, router, global styles
├── pages/          Route-level components (thin: they compose features)
├── features/
│   ├── work-items/ components/, hooks/, api/, types.ts. Everything about work items
│   ├── boards/
│   ├── projects/
│   └── auth/
├── components/ui/  Reusable, feature-agnostic pieces (Button, Modal, Badge)
├── lib/            api client, date helpers, etc.
└── types/          Truly shared types
```

**Why feature-based?** In a "type-based" layout (`components/`, `hooks/`, `services/` at the
top level), one feature is spread over 5 folders. With features, everything you need for a
change sits in one place, and deleting a feature means deleting one folder.
*You'll start flat in Phase 3 and refactor to this in task P4-07, so you feel why it matters.*

## 5. Key design principles we follow
- **Single source of truth:** the database for server data, one state owner for UI data.
- **Validate at boundaries:** check all input when it enters the system (API requests, forms).
- **Stateless API:** run any number of instances behind a load balancer.
- **Measure before optimizing.**
- **Make illegal states unrepresentable** with TypeScript union types.
