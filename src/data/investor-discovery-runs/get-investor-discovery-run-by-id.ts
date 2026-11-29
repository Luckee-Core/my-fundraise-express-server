import type { InvestorDiscoveryRunRow } from '../../model/investor-discovery-run';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Fetches a discovery run by primary key. */
export const getInvestorDiscoveryRunById = async (client: CanonicalDataClient, id: string): Promise<InvestorDiscoveryRunRow | null> =>
  invokeCanonicalDataOperation<InvestorDiscoveryRunRow | null>(client, 'getInvestorDiscoveryRunById', [id]);
