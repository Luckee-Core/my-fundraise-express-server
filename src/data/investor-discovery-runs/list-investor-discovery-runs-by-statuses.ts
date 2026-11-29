import type { InvestorDiscoveryRunRow, InvestorDiscoveryRunStatus } from '../../model/investor-discovery-run';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists runs (any user) whose status is one of `statuses` — used to find runs interrupted by a restart. */
export const listInvestorDiscoveryRunsByStatuses = async (
  client: CanonicalDataClient,
  statuses: InvestorDiscoveryRunStatus[],
): Promise<InvestorDiscoveryRunRow[]> =>
  invokeCanonicalDataOperation<InvestorDiscoveryRunRow[]>(client, 'listInvestorDiscoveryRunsByStatuses', [statuses]);
