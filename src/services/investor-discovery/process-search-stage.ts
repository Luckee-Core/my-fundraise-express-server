import type { InvestorDiscoveryRunRow } from '../../model/investor-discovery-run';
import {
  createInvestorDiscoverySearchQuery,
  updateInvestorDiscoverySearchQuery,
} from '../../data/investor-discovery-search-queries';
import { createInvestorDiscoverySearchResults } from '../../data/investor-discovery-search-results';
import { upsertInvestorDiscoverySite, updateInvestorDiscoverySite } from '../../data/investor-discovery-sites';
import { buildDiscoveryQueries } from '../../utils/investor-discovery';
import { classifySite, extractDomain, normalizeUrl } from '../../utils/web-crawl';
import type { CanonicalDataClient } from '../canonical-data-client/types';
import { isDiscoveryRunCancelRequested } from './discovery-run-registry';
import { processRunGoogleSearch } from './process-run-google-search';

/**
 * Stage 1: build queries → one Apify Google search each → store the top N results →
 * dedupe result URLs into sites (mention_count = how many queries surfaced the URL).
 * A failed query is recorded on its row and does not fail the run.
 */
export const processSearchStage = async (
  client: CanonicalDataClient,
  run: InvestorDiscoveryRunRow,
): Promise<void> => {
  const queries = buildDiscoveryQueries(run.inputs, run.max_queries);
  console.log('🚀 processSearchStage', { runId: run.id, queries: queries.length });

  for (const query of queries) {
    if (isDiscoveryRunCancelRequested(run.id)) return;
    const row = await createInvestorDiscoverySearchQuery(client, {
      userId: run.user_id,
      runId: run.id,
      queryText: query.queryText,
      queryKind: query.queryKind,
      location: query.location,
    });
    const requestedAt = new Date().toISOString();
    await updateInvestorDiscoverySearchQuery(client, row.id, { status: 'running', requestedAt });

    try {
      const { links, raw } = await processRunGoogleSearch({
        query: query.queryText,
        resultsPerQuery: run.results_per_query,
      });

      const results = [];
      for (const link of links) {
        const url = normalizeUrl(link.url);
        if (!url) continue;
        const domain = extractDomain(url);
        const { siteKind, blocked } = classifySite(url);
        const site = await upsertInvestorDiscoverySite(client, {
          userId: run.user_id,
          runId: run.id,
          url,
          domain,
          siteKind,
        });
        if (blocked && site.status === 'pending') {
          await updateInvestorDiscoverySite(client, site.id, {
            status: 'skipped',
            skipReason: 'Login-walled or ToS-restricted host',
          });
        }
        results.push({
          userId: run.user_id,
          queryId: row.id,
          siteId: site.id,
          rank: link.rank,
          url,
          domain,
          title: link.title,
          snippet: link.snippet,
        });
      }
      await createInvestorDiscoverySearchResults(client, results);
      await updateInvestorDiscoverySearchQuery(client, row.id, {
        status: 'completed',
        resultCount: results.length,
        rawResponse: raw,
        completedAt: new Date().toISOString(),
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Search failed';
      console.error('❌ processSearchStage query failed', { query: query.queryText, message });
      await updateInvestorDiscoverySearchQuery(client, row.id, {
        status: 'failed',
        errorMessage: message,
        completedAt: new Date().toISOString(),
      });
      if (message.includes('APIFY_API_TOKEN')) throw error;
    }
  }
};
