import { APIFY_FETCH_TIMEOUT_MS, APIFY_RUN_SYNC_URL } from './config';
import type { SerpLink } from './types';

type ApifyActorInput = {
  queries: string;
  countryCode: string;
  languageCode: string;
  maxPagesPerQuery: number;
  resultsPerPage: number;
  mobileResults: boolean;
};

const isGoogleHost = (url: string): boolean => {
  try {
    const host = new URL(url).hostname;
    return host === 'google.com' || host.endsWith('.google.com');
  } catch {
    return true;
  }
};

/** Maps Apify dataset items (nested `organicResults` or flat organic rows) to ranked links. */
const mapOrganicResults = (items: unknown[]): SerpLink[] => {
  const out: SerpLink[] = [];
  const seen = new Set<string>();
  const push = (row: Record<string, unknown>): void => {
    const url = typeof row.url === 'string' ? row.url.trim() : '';
    if (!url.startsWith('http') || seen.has(url) || isGoogleHost(url)) return;
    seen.add(url);
    out.push({
      rank: out.length + 1,
      url,
      title: typeof row.title === 'string' ? row.title.trim().replace(/\s+/g, ' ') : null,
      snippet: typeof row.description === 'string' ? row.description.trim() : null,
    });
  };
  for (const raw of items) {
    if (!raw || typeof raw !== 'object') continue;
    const row = raw as Record<string, unknown>;
    if (Array.isArray(row.organicResults)) {
      for (const organic of row.organicResults) {
        if (organic && typeof organic === 'object') push(organic as Record<string, unknown>);
      }
    }
    if (row.type === 'organic') push(row);
  }
  return out;
};

/** Keeps only organic results from the raw dataset so the stored raw_response stays small. */
const trimRawDataset = (items: unknown[]): unknown[] =>
  items.map((raw) => {
    if (!raw || typeof raw !== 'object') return raw;
    const row = raw as Record<string, unknown>;
    return { searchQuery: row.searchQuery, organicResults: row.organicResults ?? [] };
  });

/**
 * Runs one Google search through the Apify Google Search Results Scraper (sync dataset endpoint)
 * and returns the top `resultsPerQuery` organic links. Pattern: philly-ai-consulting
 * `src/services/google-search/process-google-serp-scrape.ts`.
 */
export const processRunGoogleSearch = async (input: {
  query: string;
  resultsPerQuery: number;
}): Promise<{ links: SerpLink[]; raw: unknown[] }> => {
  const token = process.env.APIFY_API_TOKEN?.trim();
  if (!token) throw new Error('APIFY_API_TOKEN is not set (Apify Console → Settings → API & Integrations)');

  const url = new URL(APIFY_RUN_SYNC_URL);
  url.searchParams.set('token', token);
  url.searchParams.set('timeout', '300');

  const body: ApifyActorInput = {
    queries: input.query,
    countryCode: 'us',
    languageCode: 'en',
    maxPagesPerQuery: Math.ceil(input.resultsPerQuery / 10),
    resultsPerPage: 10,
    mobileResults: false,
  };

  console.log('🤖 processRunGoogleSearch apify start', { query: input.query });
  const startedAt = Date.now();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), APIFY_FETCH_TIMEOUT_MS);
  let res: Response;
  try {
    res = await fetch(url.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error(`Apify search timed out after ${APIFY_FETCH_TIMEOUT_MS}ms`);
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }

  const text = await res.text();
  let parsed: unknown;
  try {
    parsed = text ? JSON.parse(text) : null;
  } catch {
    throw new Error(`Apify returned non-JSON (HTTP ${res.status})`);
  }
  if (!res.ok) {
    const detail =
      parsed && typeof parsed === 'object' && 'error' in parsed
        ? JSON.stringify((parsed as { error: unknown }).error)
        : text.slice(0, 400);
    throw new Error(`Apify search failed: HTTP ${res.status} ${detail}`);
  }
  if (!Array.isArray(parsed)) throw new Error('Apify returned unexpected JSON (expected a dataset items array)');

  const links = mapOrganicResults(parsed).slice(0, input.resultsPerQuery);
  console.log('✅ processRunGoogleSearch apify done', { query: input.query, links: links.length, ms: Date.now() - startedAt });
  return { links, raw: trimRawDataset(parsed) };
};
