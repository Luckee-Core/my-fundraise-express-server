import type { InvestorDiscoverySiteRow } from '../../model/investor-discovery-site';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists a run's sites, most-mentioned first. */
export const listInvestorDiscoverySitesByRunId = async (client: CanonicalDataClient, runId: string): Promise<InvestorDiscoverySiteRow[]> =>
  invokeCanonicalDataOperation<InvestorDiscoverySiteRow[]>(client, 'listInvestorDiscoverySitesByRunId', [runId]);
