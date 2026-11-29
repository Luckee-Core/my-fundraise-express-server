import type { InvestorDiscoveryRunRow, UpdateInvestorDiscoveryRunInput } from '../../model/investor-discovery-run';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Patches status / timing fields on a discovery run. */
export const updateInvestorDiscoveryRun = async (client: CanonicalDataClient, id: string, patch: UpdateInvestorDiscoveryRunInput): Promise<InvestorDiscoveryRunRow | null> =>
  invokeCanonicalDataOperation<InvestorDiscoveryRunRow | null>(client, 'updateInvestorDiscoveryRun', [id, patch]);
