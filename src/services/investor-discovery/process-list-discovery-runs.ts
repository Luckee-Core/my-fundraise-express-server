import type { InvestorDiscoveryRunRow } from '../../model/investor-discovery-run';
import { listInvestorDiscoveryRunsByUserId } from '../../data/investor-discovery-runs';
import type { CanonicalDataClient } from '../canonical-data-client/types';

/**
 * Lists a user's discovery runs, newest first.
 */
export const processListDiscoveryRuns = async (
  client: CanonicalDataClient,
  userId: string,
): Promise<InvestorDiscoveryRunRow[]> => listInvestorDiscoveryRunsByUserId(client, userId);
