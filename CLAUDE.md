# my-fundraise-express-server

HTTP API for My Fundraise (port **3019**). Serves `/api/data/*` CRUD, AI features (investor extract, pitch-deck slide studio, business context), and `GET /api-docs.json`. **Owns no database**: all CRUD goes to my-fundraise-storage-express-server via `invokeCanonicalDataOperation` (ADR 009).

- Dev: `npm run dev` · Typecheck/build: `npm run build` · Health: `curl localhost:3019/api/health`
- Env: `MY_FUNDRAISE_STORAGE_URL` + `MY_FUNDRAISE_STORAGE_SECRET` (direct) or the gateway vars; `ANTHROPIC_API_KEY`; `APIFY_API_TOKEN` (investor discovery).
- Long-running / AI work: ADR 013 (background run + polling, `generateStructured`, models in `src/services/ai/model-config.ts`). Never add `pg` or `@supabase/*`.
- Before any feature, read `.cursor/architecture/README.md`. Path-scoped reminders load from `.claude/rules/`.
- A new CRUD op needs a storage function with the **same name** first. A new route needs an `/api-docs.json` catalog entry.
- Cross-repo map and the `/add-fundraise-entity` workflow: `../CLAUDE.md` (launch Claude from `~/github/my-fundraise` for cross-repo work).
- `/adr-audit` checks this repo against its ADRs.

## Agent rules (single source of truth, shared with Cursor)

@.cursor/rules/AGENTS.md
