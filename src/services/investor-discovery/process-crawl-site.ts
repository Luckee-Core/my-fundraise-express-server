import type { InvestorDiscoveryPageDiscoveredVia, InvestorDiscoveryPageKind } from '../../model/investor-discovery-page';
import type { InvestorDiscoverySiteRow } from '../../model/investor-discovery-site';
import { upsertInvestorDiscoveryPage } from '../../data/investor-discovery-pages';
import { updateInvestorDiscoverySite } from '../../data/investor-discovery-sites';
import {
  extractSectionLinks,
  hashContent,
  htmlToText,
  isAllowedByRobots,
  normalizeUrl,
  parseRobotsDisallow,
  parseSitemapUrls,
  scoreCrawlLink,
} from '../../utils/web-crawl';
import type { CanonicalDataClient } from '../canonical-data-client/types';
import { CRAWL } from './config';
import { processFetchPage } from './process-fetch-page';

type CrawlTarget = { url: string; pageKind: InvestorDiscoveryPageKind; via: InvestorDiscoveryPageDiscoveredVia };

/** Fetches one page, extracts text, and stores it. Returns the raw HTML for link discovery. */
const fetchAndStorePage = async (
  client: CanonicalDataClient,
  site: InvestorDiscoverySiteRow,
  target: CrawlTarget,
): Promise<string | null> => {
  const fetched = await processFetchPage(target.url);
  const extracted = fetched.body ? htmlToText(fetched.body, CRAWL.maxPageChars) : null;
  await upsertInvestorDiscoveryPage(client, {
    userId: site.user_id,
    siteId: site.id,
    url: target.url,
    pageKind: target.pageKind,
    discoveredVia: target.via,
    httpStatus: fetched.status,
    title: extracted?.title ?? null,
    publishedAt: extracted?.publishedAt ?? null,
    contentText: extracted?.text || null,
    contentHash: extracted?.text ? hashContent(extracted.text) : null,
    fetchedAt: new Date().toISOString(),
    errorMessage: fetched.error,
  });
  return fetched.body;
};

/** Picks the best-scoring links, at most `maxPagesPerKind` per page kind. */
const pickTargets = (
  candidates: Array<{ url: string; text: string; via: InvestorDiscoveryPageDiscoveredVia }>,
  disallow: string[],
  limit: number,
  exclude: Set<string>,
): CrawlTarget[] => {
  const scored = candidates
    .filter((c) => !exclude.has(c.url) && isAllowedByRobots(c.url, disallow))
    .map((c) => ({ ...c, ...scoreCrawlLink(c.url, c.text, c.via) }))
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score);
  const perKind = new Map<string, number>();
  const picked: CrawlTarget[] = [];
  const seen = new Set<string>();
  for (const c of scored) {
    if (picked.length >= limit) break;
    if (seen.has(c.url) || (perKind.get(c.pageKind) ?? 0) >= CRAWL.maxPagesPerKind) continue;
    seen.add(c.url);
    perKind.set(c.pageKind, (perKind.get(c.pageKind) ?? 0) + 1);
    picked.push({ url: c.url, pageKind: c.pageKind, via: c.via });
  }
  return picked;
};

/**
 * Crawls one site. Articles: fetch the result page only. Fund sites: robots.txt → home page →
 * sitemap.xml + nav / header / footer links scored by keyword → up to `maxPagesPerSite` pages.
 */
export const processCrawlSite = async (
  client: CanonicalDataClient,
  site: InvestorDiscoverySiteRow,
  maxPagesPerSite: number,
): Promise<void> => {
  await updateInvestorDiscoverySite(client, site.id, { status: 'crawling', errorMessage: null });
  try {
    const origin = new URL(site.url).origin;
    const robots = await processFetchPage(`${origin}/robots.txt`, {
      timeoutMs: CRAWL.robotsTimeoutMs,
      accept: 'text/plain',
    });
    const disallow = robots.body ? parseRobotsDisallow(robots.body) : [];
    const robotsAllowed = isAllowedByRobots(site.url, disallow);
    if (!robotsAllowed) {
      await updateInvestorDiscoverySite(client, site.id, {
        status: 'skipped',
        robotsAllowed: false,
        skipReason: 'Disallowed by robots.txt',
      });
      return;
    }

    const entryKind: InvestorDiscoveryPageKind = site.site_kind === 'article' ? 'article' : 'home';
    const entryHtml = await fetchAndStorePage(client, site, { url: site.url, pageKind: entryKind, via: 'serp' });
    if (!entryHtml) {
      await updateInvestorDiscoverySite(client, site.id, {
        status: 'failed',
        robotsAllowed,
        errorMessage: 'Entry page could not be fetched',
      });
      return;
    }

    if (site.site_kind !== 'article' && maxPagesPerSite > 1) {
      const sitemap = await processFetchPage(`${origin}/sitemap.xml`, {
        timeoutMs: CRAWL.robotsTimeoutMs,
        accept: 'application/xml,text/xml',
      });
      const sitemapLinks = sitemap.body
        ? parseSitemapUrls(sitemap.body)
            .slice(0, CRAWL.maxSitemapUrls)
            .map((url) => normalizeUrl(url))
            .filter((url): url is string => Boolean(url) && new URL(url as string).origin === origin)
            .map((url) => ({ url, text: '', via: 'sitemap' as const }))
        : [];
      const sectionLinks = extractSectionLinks(entryHtml, site.url).map((link) => ({
        url: link.url,
        text: link.text,
        via: link.via,
      }));
      const targets = pickTargets(
        [...sectionLinks, ...sitemapLinks],
        disallow,
        maxPagesPerSite - 1,
        new Set([normalizeUrl(site.url) ?? site.url]),
      );
      for (const target of targets) {
        await fetchAndStorePage(client, site, target);
      }
    }

    await updateInvestorDiscoverySite(client, site.id, { status: 'done', robotsAllowed });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Crawl failed';
    console.error('❌ processCrawlSite', { siteId: site.id, message });
    await updateInvestorDiscoverySite(client, site.id, { status: 'failed', errorMessage: message });
  }
};
