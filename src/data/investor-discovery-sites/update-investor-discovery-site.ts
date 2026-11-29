import type { InvestorDiscoverySiteRow, UpdateInvestorDiscoverySiteInput } from '../../model/investor-discovery-site';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Patches crawl status fields on a site. */
export const updateInvestorDiscoverySite = async (client: CanonicalDataClient, id: string, patch: UpdateInvestorDiscoverySiteInput): Promise<InvestorDiscoverySiteRow | null> =>
  invokeCanonicalDataOperation<InvestorDiscoverySiteRow | null>(client, 'updateInvestorDiscoverySite', [id, patch]);
