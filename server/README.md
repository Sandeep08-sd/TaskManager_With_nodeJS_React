# server/: Node.js + TypeScript API

⏳ **Built in Phase 5 (P5).** It's intentionally empty for now, so focus on the frontend first.

Planned structure (see [../docs/02-architecture.md](../docs/02-architecture.md#3-backend-layering-phase-5)):

```
server/
├── src/
│   ├── config/        Load and validate env vars at startup (fail fast if one is missing)
│   ├── modules/
│   │   └── work-items/
│   │       ├── work-items.routes.ts
│   │       ├── work-items.controller.ts
│   │       ├── work-items.service.ts
│   │       ├── work-items.repository.ts
│   │       └── work-items.schema.ts      Zod validation schemas
│   ├── middleware/    auth, error handler, request logging
│   ├── db/            connection pool
│   ├── app.ts         builds the Express app (importable in tests)
│   └── server.ts      starts listening (the only file with side effects)
├── db/
│   ├── migrations/    Versioned, ordered schema changes: 001_init.sql, 002_...
│   └── seeds/         Sample data for local development
├── .env.example
└── package.json
```

**Why split `app.ts` and `server.ts`?** Tests can import the app and send requests to it
without opening a real network port.
