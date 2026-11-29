import type { InvestorDiscoverySearchQueryRow } from '../../model/investor-discovery-search-query';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists a run's search queries (raw_response omitted). */
export const listInvestorDiscoverySearchQueriesByRunId = async (client: CanonicalDataClient, runId: string): Promise<InvestorDiscoverySearchQueryRow[]> =>
  invokeCanonicalDataOperation<InvestorDiscoverySearchQueryRow[]>(client, 'listInvestorDiscoverySearchQueriesByRunId', [runId]);
