import type { InvestorDiscoveryRunRow } from '../../model/investor-discovery-run';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists a user's discovery runs, newest first. */
export const listInvestorDiscoveryRunsByUserId = async (client: CanonicalDataClient, userId: string): Promise<InvestorDiscoveryRunRow[]> =>
  invokeCanonicalDataOperation<InvestorDiscoveryRunRow[]>(client, 'listInvestorDiscoveryRunsByUserId', [userId]);
