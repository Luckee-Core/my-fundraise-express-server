# 013 – AI pipelines and background jobs

## Status

Accepted (first used by `src/services/investor-discovery/`; storage ADR 014)

## Context

Investor discovery runs for minutes: Google searches through Apify, a crawl, then AI extraction and scoring over dozens of sites and candidates. The earlier AI features (`investor-extract`, `pitch-deck-slide-studio`) were single request/response calls that hard-coded Haiku 4.5 and parsed JSON by stripping code fences. We need one pattern for long multi-stage work and for structured AI output that the next feature can copy.

## Decision

### Background jobs (run row + polling)

- `POST /api/{feature}/runs` validates, creates a run row in storage, starts `processRunX()` **without awaiting it** (`void`), and returns the pending run.
- The run row is the source of truth: `status` per stage, counts, `cost_usd`, `error_message`, `started_at` / `completed_at`. Clients poll `GET /runs/:id`.
- The orchestrator (`process-run-{feature}.ts`) runs stages in order, updates status before each stage, refreshes counts after each, and marks the run `failed` with the message on any throw. Per-item failures (one query, one site, one candidate) are recorded on that item's row and do not fail the run.
- One stage per `process-{stage}-stage.ts`; per-item work in its own `processX()` (e.g. `process-crawl-site.ts`). Stages are re-runnable on a saved run (`POST /runs/:id/rerun { stage }`) so prompts and crawlers can be tuned without paying for earlier stages again.
- `discovery-run-registry.ts` (in-process map) blocks double-starts and carries a cancel flag; stages check `is…CancelRequested(runId)` before each query / site / candidate. `POST /runs/:id/cancel` sets the flag, or — when the run isn't executing here (orphaned by a restart, including dev-server reloads) — marks it `cancelled` in storage. At startup, `processRecoverInterruptedDiscoveryRuns` marks every run still in an active status `failed` with a resumable message (a new process executes nothing, so those runs were cut off). Orphaned runs can be resumed with `rerun` from a later stage. Move to local-scheduler only if runs must survive restarts.

### Structured AI calls

- Use `generateStructured()` (`src/services/ai/generate-structured.ts`): `output_config.format` with a JSON schema, so the API constrains the output. No fence stripping or JSON repair in feature code.
- Model choice lives in `src/services/ai/model-config.ts` by message type, never inline:
  - bulk extraction → `claude-haiku-5-5` (cheapest), effort `low`, thinking `disabled`
  - judgment calls → `claude-opus-5-5`, effort `low`/`medium`
  - Claude 5-family models reject non-default sampling params; don't set `temperature` for them.
- Prompts and schemas live in `{feature}-{purpose}-prompt.ts` next to the `processX()` that uses them.
- Every AI call writes the request / response / exchange ledger (storage ADR 011 domain rules). Failed or refused calls still write an exchange with `status: 'failed'` and `error_message`.
- Cost: `estimateCostUsd(model, usage)` from the price table in `model-config.ts`; stored on the exchange and added to the run (`add{Run}Cost`).
- Validate AI claims against source data before persisting (investor discovery drops candidates whose quote is not found verbatim in the crawled page).

### External calls

- Third-party HTTP (Apify, page fetches) lives in `process-*.ts` files in the feature folder with explicit timeouts; keys come from env (`APIFY_API_TOKEN`) and are checked before a run starts.
- Pure helpers (URL normalization, robots/sitemap parsing, link scoring, query building) go in `src/utils/{capability}/` (`web-crawl/`, `investor-discovery/`, `async/`).

## Consequences

- New long-running AI features copy `src/services/investor-discovery/` (config, types, stages, orchestrator, start/rerun, prompts).
- `investor-extract` and `pitch-deck-slide-studio` still use the legacy `generateCompletion` + Haiku 4.5; migrate them to `generateStructured` when they are next touched.

## Related

- [002 – Router factory & handler pattern](./002-router-factory-and-handler-pattern.md)
- [009 – Storage / API split](./009-storage-api-split.md)
- [012 – API docs catalog](./012-api-docs-catalog.md)
- Storage [014 – Investor discovery](../../../my-fundraise-storage-express-server/.cursor/architecture/014-investor-discovery.md)
