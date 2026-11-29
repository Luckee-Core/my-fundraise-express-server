import type { InvestorDiscoverySearchResultRow } from '../../model/investor-discovery-search-result';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists all ranked results across a run's queries. */
export const listInvestorDiscoverySearchResultsByRunId = async (client: CanonicalDataClient, runId: string): Promise<InvestorDiscoverySearchResultRow[]> =>
  invokeCanonicalDataOperation<InvestorDiscoverySearchResultRow[]>(client, 'listInvestorDiscoverySearchResultsByRunId', [runId]);
