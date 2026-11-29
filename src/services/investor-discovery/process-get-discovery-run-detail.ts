import { getInvestorDiscoveryRunById } from '../../data/investor-discovery-runs';
import { listInvestorDiscoverySearchQueriesByRunId } from '../../data/investor-discovery-search-queries';
import { listInvestorDiscoverySearchResultsByRunId } from '../../data/investor-discovery-search-results';
import { listInvestorDiscoverySitesByRunId } from '../../data/investor-discovery-sites';
import type { CanonicalDataClient } from '../canonical-data-client/types';
import type { DiscoveryRunDetail } from './types';

/**
 * Loads a run with its queries, ranked results, and sites (for the progress view). Null when not found.
 */
export const processGetDiscoveryRunDetail = async (
  client: CanonicalDataClient,
  runId: string,
): Promise<DiscoveryRunDetail | null> => {
  const run = await getInvestorDiscoveryRunById(client, runId);
  if (!run) return null;
  const [queries, results, sites] = await Promise.all([
    listInvestorDiscoverySearchQueriesByRunId(client, runId),
    listInvestorDiscoverySearchResultsByRunId(client, runId),
    listInvestorDiscoverySitesByRunId(client, runId),
  ]);
  return { run, queries, results, sites };
};
