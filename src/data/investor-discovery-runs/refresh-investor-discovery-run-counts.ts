import type { InvestorDiscoveryRunRow } from '../../model/investor-discovery-run';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Recomputes query / site / page / candidate counts from child tables. */
export const refreshInvestorDiscoveryRunCounts = async (client: CanonicalDataClient, id: string): Promise<InvestorDiscoveryRunRow | null> =>
  invokeCanonicalDataOperation<InvestorDiscoveryRunRow | null>(client, 'refreshInvestorDiscoveryRunCounts', [id]);
