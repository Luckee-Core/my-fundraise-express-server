import type { InvestorDiscoverySiteKind } from '../../model/investor-discovery-site';
import { extractDomain } from './extract-domain';

/** Login-walled or ToS-restricted hosts: never crawled (storage ADR 014 guardrails). */
const BLOCKED_DOMAINS = [
  'linkedin.com',
  'facebook.com',
  'instagram.com',
  'x.com',
  'twitter.com',
  'youtube.com',
  'tiktok.com',
  'reddit.com',
  'crunchbase.com',
  'pitchbook.com',
  'wellfound.com',
  'angel.co',
  'glassdoor.com',
];

/** Hosts whose pages are lists / news rather than a single fund. */
const PUBLISHER_DOMAINS = [
  'techcrunch.com',
  'forbes.com',
  'businessinsider.com',
  'inc.com',
  'entrepreneur.com',
  'axios.com',
  'medium.com',
  'substack.com',
  'technical.ly',
  'builtin.com',
  'phillymag.com',
  'bizjournals.com',
  'openvc.app',
  'failory.com',
  'seedtable.com',
  'visible.vc',
  'nfx.com',
  'signal.nfx.com',
  'vcsheet.com',
  'shizune.co',
  'eu-startups.com',
  'wikipedia.org',
];

const matchesDomain = (domain: string, list: string[]): boolean =>
  list.some((entry) => domain === entry || domain.endsWith(`.${entry}`));

const ARTICLE_PATH = /\b(best|top|most|list|ranking|guide|investors?-in|angels?|vcs?|venture-capital|\d{4})\b/i;

/**
 * Classifies a search result URL: `directory` hosts are skipped, `article` pages are parsed directly,
 * `fund_site` homepages get a full crawl.
 */
export const classifySite = (url: string): { siteKind: InvestorDiscoverySiteKind; blocked: boolean } => {
  const domain = extractDomain(url);
  if (matchesDomain(domain, BLOCKED_DOMAINS)) return { siteKind: 'directory', blocked: true };
  if (matchesDomain(domain, PUBLISHER_DOMAINS)) return { siteKind: 'article', blocked: false };
  const path = new URL(url).pathname.replace(/[/_]+/g, '-');
  const depth = new URL(url).pathname.split('/').filter(Boolean).length;
  if (depth >= 2 || (depth === 1 && ARTICLE_PATH.test(path))) return { siteKind: 'article', blocked: false };
  return { siteKind: 'fund_site', blocked: false };
};
