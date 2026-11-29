import type { InvestorDiscoveryRunRow } from '../../model/investor-discovery-run';
import { listInvestorDiscoverySitesByRunId } from '../../data/investor-discovery-sites';
import { mapWithConcurrency } from '../../utils/async/map-with-concurrency';
import type { CanonicalDataClient } from '../canonical-data-client/types';
import { CRAWL } from './config';
import { isDiscoveryRunCancelRequested } from './discovery-run-registry';
import { processCrawlSite } from './process-crawl-site';

/**
 * Stage 2: crawl every site that isn't skipped. On a re-run, sites already `done` are crawled again
 * (pages upsert by URL), so the operator can re-crawl after tuning the crawler.
 */
export const processCrawlStage = async (
  client: CanonicalDataClient,
  run: InvestorDiscoveryRunRow,
): Promise<void> => {
  const sites = (await listInvestorDiscoverySitesByRunId(client, run.id)).filter((site) => site.status !== 'skipped');
  console.log('🚀 processCrawlStage', { runId: run.id, sites: sites.length });
  await mapWithConcurrency(sites, CRAWL.siteConcurrency, async (site) => {
    if (isDiscoveryRunCancelRequested(run.id)) return;
    await processCrawlSite(client, site, run.max_pages_per_site);
  });
};
