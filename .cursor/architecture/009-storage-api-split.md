# 009 – Storage / API split

## Status

Accepted

## Context

Fundraise rows live in **my-fundraise-storage-express-server** (Postgres on port **3097** by default). **my-fundraise-express-server** (this repo) has **no `DATABASE_URL` and no `pg`**.

## Decision

### Express data layer

- `src/data/{table}/` stays one function per file; each calls storage via `invokeCanonicalDataOperation(client, '<sameName>', args)`.
- Operation names **must match** storage data function names exactly (see storage `build-storage-operation-registry.ts`).
- `CanonicalDataClient` via `initializeManagedCanonicalDataClient()` at startup → `getManagedCanonicalDataClient()` / `requireDataClient(res)` (null → `500`).

### Access modes (`src/services/canonical-data-client/config.ts`)

| Mode | Env | Request target |
|------|-----|----------------|
| **direct** (default when gateway unset) | `MY_FUNDRAISE_STORAGE_URL`, `MY_FUNDRAISE_STORAGE_SECRET` | Storage `POST /api/storage/v1/invoke` with `x-storage-secret` |
| **gateway** | `MY_FUNDRAISE_GATEWAY_URL`, `MY_FUNDRAISE_GATEWAY_PROJECT_ID`, `MY_FUNDRAISE_GATEWAY_SECRET` | Main dispatcher `/{projectId}/api/...` with gate secret |

Also: `CANONICAL_DATA_ACCESS_MODE` (`direct` \| `gateway`), `MY_FUNDRAISE_DIRECT_URL`, `MAIN_GATEWAY_*`, `DISPATCHER_GATE_SECRET`.

### HTTP surface (this repo)

| Mount | Purpose |
|-------|---------|
| `/api/data/*` | Fundraise CRUD for web |
| `/api/investor-extract`, `/api/pitch-deck-slide-studio`, `/api/business-context` | AI / seed features |
| `/api/health` | Liveness |

Browsers never call storage — only this Express host.

## Availability

- Express **starts** when storage is down; data routes return `500` when the canonical client is not configured or invoke fails.
- Deploy **storage** before Express when adding or renaming invoke operations.

## Consequences

- Adding CRUD = storage data function first, then express invoke wrapper with the **same export name**.
- Row types in `src/model/{entity}/` mirror storage models.

## Related

- Storage [009 – Storage / API split](../../../my-fundraise-storage-express-server/.cursor/architecture/009-storage-api-split.md) (when present)
- [003 – Data layer CRUD boundaries](./003-data-layer-crud-boundaries.md)
- [004 – Managed clients & startup init](./004-managed-clients-and-startup-init.md)
