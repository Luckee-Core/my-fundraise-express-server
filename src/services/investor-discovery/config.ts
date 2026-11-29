/** Investor discovery tuning (storage ADR 014). */

export const APIFY_GOOGLE_SEARCH_ACTOR = 'apify~google-search-scraper';
export const APIFY_RUN_SYNC_URL = `https://api.apify.com/v2/acts/${APIFY_GOOGLE_SEARCH_ACTOR}/run-sync-get-dataset-items`;
export const APIFY_FETCH_TIMEOUT_MS = 180_000;

/** Run caps: defaults and hard limits applied to POST /runs input. */
export const RUN_LIMITS = {
  maxQueries: { default: 10, min: 1, max: 30 },
  resultsPerQuery: { default: 20, min: 1, max: 20 },
  maxPagesPerSite: { default: 5, min: 1, max: 10 },
} as const;

export const CRAWL = {
  userAgent: 'MyFundraiseBot/1.0 (self-hosted investor research; respects robots.txt)',
  pageTimeoutMs: 15_000,
  robotsTimeoutMs: 5_000,
  maxHtmlBytes: 2_000_000,
  maxPageChars: 30_000,
  maxSitemapUrls: 300,
  /** Pages of one kind (team, portfolio, ...) fetched per site. */
  maxPagesPerKind: 2,
  siteConcurrency: 4,
} as const;

export const PARSE = {
  /** Characters of page text sent per site in one parse call. */
  maxContentChars: 60_000,
  concurrency: 3,
} as const;

export const FIT = {
  maxQuotes: 5,
  concurrency: 4,
} as const;

export const DISCOVERY_STAGES = ['search', 'crawl', 'parse', 'fit'] as const;
