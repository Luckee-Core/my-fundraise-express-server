---
paths:
  - "src/data/**"
---

# `src/data/` — CRUD only

Read before editing: [003 – Data layer CRUD boundaries](../../.cursor/architecture/003-data-layer-crud-boundaries.md), [008 – Domain models](../../.cursor/architecture/008-domain-models.md).

- One table folder, **one exported CRUD function per file**, JSDoc on each.
- **No `types.ts` here** — import row/input types from `src/model/{entity}`.
- No business rules, orchestration, or HTTP (`req`/`res`) in CRUD files.
- Barrel `index.ts` exports CRUD functions only.

- **This repo has no Postgres.** Each CRUD file calls `invokeCanonicalDataOperation(client, '<sameName>', args)`; the op name MUST equal the storage function name ([009](../../.cursor/architecture/009-storage-api-split.md)).
- Entity HTTP handlers live in `src/data/{table}/routes/` and mount under `/api/data` ([011](../../.cursor/architecture/011-api-data-entity-routers.md)). Add every new route to the `/api-docs.json` catalog ([012](../../.cursor/architecture/012-api-docs-catalog.md)).
