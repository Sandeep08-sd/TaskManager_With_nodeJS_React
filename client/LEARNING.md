# client/: React + TypeScript frontend

Task **P3-02** ([../docs/steps/P3-react-setup.md](../docs/steps/P3-react-setup.md)) generates the project in this folder with Vite.
When Vite says the folder isn't empty, choose **"Ignore files and continue"**.
(This file is named `LEARNING.md` on purpose, so Vite's `README.md` won't overwrite it.)

Phase 3 uses a flat structure so you can learn the basics:

```
client/src/
├── components/   WorkItemCard.tsx, WorkItemList.tsx, ...
├── types/        workItem.ts
├── data/         mockWorkItems.ts (fake data until the API exists)
├── App.tsx
└── main.tsx
```

In task P4-07 you'll refactor to the feature-based layout in
[../docs/02-architecture.md](../docs/02-architecture.md#4-frontend-structure-phase-4-feature-based-not-type-based).
