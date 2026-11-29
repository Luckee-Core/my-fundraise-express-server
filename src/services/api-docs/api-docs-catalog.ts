import type { ApiDocsCatalog, ApiDocsGroup } from './types';

const DEFAULT_PORT = 3019;
const ts = '2026-06-27T12:00:00.000Z';

const successExample = { success: true, data: {} };
const errorExample = { success: false, error: 'Error message' };

const envelopeResponses = [
  { status: 200, description: 'Success', example: successExample },
  { status: 400, description: 'Validation error', example: errorExample },
  { status: 500, description: 'Server error', example: errorExample },
];

const crudEndpoints = (entity: string, path: string) => [
  { method: 'GET' as const, path, summary: `List ${entity}`, responses: envelopeResponses },
  {
    method: 'POST' as const,
    path,
    summary: `Create ${entity}`,
    requestBody: { contentType: 'application/json', example: {} },
    responses: envelopeResponses,
  },
  {
    method: 'PATCH' as const,
    path: `${path}/:id`,
    summary: `Update ${entity}`,
    requestBody: { contentType: 'application/json', example: { id: 'uuid' } },
    responses: envelopeResponses,
  },
  {
    method: 'DELETE' as const,
    path: `${path}/:id`,
    summary: `Delete ${entity}`,
    responses: envelopeResponses,
  },
];

const buildOverviewGroup = (): ApiDocsGroup => ({
  name: 'Overview',
  description: [
    'REST API for the My Fundraise CRM. Canonical Postgres lives in my-fundraise-storage-express-server; this Express server exposes HTTP (including /api/data) for the Next.js web app.',
    'Route layout: `/api/data/*` — entity CRUD; `/api/investor-extract` — AI paste import; `/api/pitch-deck-slide-studio` — per-slide AI coach; `/api/business-context` — context orchestration and snapshots; `/api/investor-discovery` — investor search pipeline; `GET /api-docs.json` — this catalog.',
    'Browser calls Express directly via `NEXT_PUBLIC_SERVER_URL` (Lead Studio pattern). Success JSON on data routes: `{ success: true, data }`. Error JSON: `{ success: false, error: string }`.',
    'OSS default has no auth — bind to localhost for trusted local dev. Requires `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`; `ANTHROPIC_API_KEY` for AI routes.',
  ].join('\n\n'),
  endpoints: [],
});

/**
 * Builds the full API documentation catalog for My Fundraise Express.
 */
export const buildApiDocsCatalog = (): ApiDocsCatalog => {
  const portFromEnv = Number(process.env.PORT);
  const port = Number.isFinite(portFromEnv) && portFromEnv > 0 ? portFromEnv : DEFAULT_PORT;
  const baseUrl =
    process.env.PUBLIC_API_URL?.trim().replace(/\/$/, '') || `http://localhost:${port}`;

  const groups: ApiDocsGroup[] = [
    buildOverviewGroup(),
    {
      name: 'Health',
      description: 'Liveness probe for load balancers and local dev.',
      endpoints: [
        {
          method: 'GET',
          path: '/api/health',
          summary: 'Health check',
          responses: [
            {
              status: 200,
              description: 'Server is running',
              example: {
                status: 'ok',
                message: 'My Fundraise Express Server is running',
                timestamp: ts,
                environment: 'development',
              },
            },
          ],
        },
      ],
    },
    {
      name: 'Investors',
      description: 'Investor pipeline CRUD and contacts.',
      endpoints: [
        ...crudEndpoints('investors', '/api/data/investors'),
        ...crudEndpoints('investor contacts', '/api/data/investor-contacts'),
      ],
    },
    {
      name: 'Graphics',
      description: 'Image graphics with TSX studio draft and optional AI generation.',
      endpoints: [
        ...crudEndpoints('graphics', '/api/data/graphics'),
        {
          method: 'PATCH',
          path: '/api/data/graphics/:id/studio-draft',
          summary: 'Save studio draft metadata',
          responses: envelopeResponses,
        },
        {
          method: 'POST',
          path: '/api/data/graphics/:id/generate-tsx',
          summary: 'Generate TSX via Cursor agent (optional keys)',
          responses: envelopeResponses,
        },
      ],
    },
    {
      name: 'Pitch decks',
      description: 'Pitch decks, slides, versions, and intro slide graphics.',
      endpoints: [
        ...crudEndpoints('pitch decks', '/api/data/pitch-decks'),
        {
          method: 'POST',
          path: '/api/data/pitch-decks/:id/versions',
          summary: 'Create new deck version',
          responses: envelopeResponses,
        },
        {
          method: 'POST',
          path: '/api/data/pitch-deck-slides/reorder',
          summary: 'Reorder slides',
          responses: envelopeResponses,
        },
        ...crudEndpoints('pitch deck slides', '/api/data/pitch-deck-slides'),
        ...crudEndpoints('intro slide graphics', '/api/data/pitch-deck-intro-slide-graphics'),
      ],
    },
    {
      name: 'Business context',
      description: 'What-is facts and sections for pitch copy.',
      endpoints: [
        ...crudEndpoints('business context sections', '/api/data/business-context-sections'),
        ...crudEndpoints('business facts', '/api/data/business-facts'),
        {
          method: 'POST',
          path: '/api/business-context/generate',
          summary: 'Generate context content',
          responses: envelopeResponses,
        },
        {
          method: 'POST',
          path: '/api/business-context/snapshots',
          summary: 'Compile the next business context snapshot from current facts',
          requestBody: { contentType: 'application/json', example: { userId: 'dev-user-id' } },
          responses: envelopeResponses,
        },
        {
          method: 'GET',
          path: '/api/business-context/snapshots/latest',
          summary: 'Latest business context snapshot (null when none)',
          queryParams: [{ name: 'userId', description: 'Owner user id', required: true }],
          responses: envelopeResponses,
        },
      ],
    },
    {
      name: 'Investor discovery',
      description:
        'Background pipeline: Apify Google search → crawl (robots, sitemap, nav/header/footer) → AI parse (Claude Haiku 5.5) → deduped candidates with quotes → AI fit vs. the business context snapshot. Requires APIFY_API_TOKEN and ANTHROPIC_API_KEY.',
      endpoints: [
        {
          method: 'POST',
          path: '/api/investor-discovery/runs',
          summary: 'Start a discovery run (returns the pending run; poll GET /runs/:runId)',
          requestBody: {
            contentType: 'application/json',
            example: {
              userId: 'dev-user-id',
              location: { city: 'Philadelphia', state: 'PA' },
              scope: 'local',
              sectors: ['fintech'],
              stages: ['seed'],
              investorTypes: ['vc', 'angel', 'angel_group'],
              extraQueries: [],
              maxQueries: 10,
              resultsPerQuery: 20,
              maxPagesPerSite: 5,
            },
          },
          responses: envelopeResponses,
        },
        {
          method: 'GET',
          path: '/api/investor-discovery/runs',
          summary: 'List discovery runs, newest first',
          queryParams: [{ name: 'userId', description: 'Owner user id', required: true }],
          responses: envelopeResponses,
        },
        {
          method: 'GET',
          path: '/api/investor-discovery/runs/:runId',
          summary: 'Run status, counts, cost, queries, ranked results, and sites',
          responses: envelopeResponses,
        },
        {
          method: 'GET',
          path: '/api/investor-discovery/runs/:runId/candidates',
          summary: 'Candidates with evidence quotes, best fit first',
          responses: envelopeResponses,
        },
        {
          method: 'POST',
          path: '/api/investor-discovery/runs/:runId/rerun',
          summary: 'Re-run from crawl, parse, or fit without searching again',
          requestBody: { contentType: 'application/json', example: { stage: 'parse' } },
          responses: envelopeResponses,
        },
        {
          method: 'POST',
          path: '/api/investor-discovery/runs/:runId/cancel',
          summary: 'Stop a running run at the next item (or mark an orphaned run cancelled)',
          responses: envelopeResponses,
        },
        {
          method: 'POST',
          path: '/api/investor-discovery/candidates/:candidateId/accept',
          summary: 'Create an investor from the candidate (or mark merged if already in the pipeline)',
          responses: envelopeResponses,
        },
        {
          method: 'POST',
          path: '/api/investor-discovery/candidates/:candidateId/reject',
          summary: 'Reject a candidate',
          responses: envelopeResponses,
        },
      ],
    },
    {
      name: 'AI services',
      description: 'Anthropic-powered extract and slide coaching.',
      endpoints: [
        {
          method: 'POST',
          path: '/api/investor-extract',
          summary: 'Extract investor profile from pasted text',
          requestBody: {
            contentType: 'application/json',
            example: { text: 'Firm name, partners, focus…', userId: 'dev-user-id' },
          },
          responses: envelopeResponses,
        },
        {
          method: 'POST',
          path: '/api/pitch-deck-slide-studio/chat',
          summary: 'Per-slide AI coach message',
          requestBody: {
            contentType: 'application/json',
            example: { slideKey: 'cover', message: 'Tighten the hook', userId: 'dev-user-id' },
          },
          responses: envelopeResponses,
        },
      ],
    },
  ];

  return {
    version: '1.0.0',
    baseUrl,
    responseEnvelope: '{ success: true, data } | { success: false, error: string }',
    groups,
  };
};
