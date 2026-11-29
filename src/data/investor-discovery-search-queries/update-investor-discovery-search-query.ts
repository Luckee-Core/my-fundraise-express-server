import type { InvestorDiscoverySearchQueryRow, UpdateInvestorDiscoverySearchQueryInput } from '../../model/investor-discovery-search-query';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Patches status / Apify result fields on a search query. */
export const updateInvestorDiscoverySearchQuery = async (client: CanonicalDataClient, id: string, patch: UpdateInvestorDiscoverySearchQueryInput): Promise<InvestorDiscoverySearchQueryRow | null> =>
  invokeCanonicalDataOperation<InvestorDiscoverySearchQueryRow | null>(client, 'updateInvestorDiscoverySearchQuery', [id, patch]);
