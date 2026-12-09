<<<<<<< HEAD
# TaskManager Tool

A work-item tracker in the style of Jira and Azure DevOps Boards. I'm building it to learn
full-stack development from the ground up: **React + TypeScript → Node.js → PostgreSQL → deployment**.

## Repository layout

```
TaskManager_Tool/
├── progress/          📊 Progress tracker: open index.html in a browser
├── learning/          Concept exercises for every phase (the real app lives in client/ and server/)
├── client/            React + TypeScript frontend (Vite)         → Phase 3–4
├── server/            Node.js + TypeScript REST API (Express)    → Phase 5
│   └── db/            SQL migrations and seed data (PostgreSQL)  → Phase 6
├── docs/
│   ├── 00-roadmap.md        Learning path, basic → master
│   ├── 01-tech-stack.md     Why each technology was chosen and how to evaluate one
│   ├── 02-architecture.md   System design, domain model, data flow
│   ├── 03-security.md       Security checklist for every layer
│   ├── adr/                 Architecture Decision Records ("why we did X")
│   ├── steps/               One guide per phase (P0-setup.md, P1-javascript.md, ...)
│   └── chat-log/            Saved conversations with ref IDs (e.g. #chat_Start_01)
├── .editorconfig      Consistent whitespace across editors
└── .gitignore         Files that must never be committed
```

## Where to start

1. Read [docs/00-roadmap.md](docs/00-roadmap.md) to see the whole journey.
2. Open [progress/index.html](progress/index.html) in your browser.
3. Start [docs/steps/P0-setup.md](docs/steps/P0-setup.md).

## Why a monorepo (client + server in one repo)?

See [docs/adr/0001-monorepo-structure.md](docs/adr/0001-monorepo-structure.md).
=======
# TaskManager_With_nodeJS_React
Learning project made with nodejs, TypeScript, React+Vite, PostgreSQL
>>>>>>> cfe47c750a2b82398026d083b925d924e0422014
