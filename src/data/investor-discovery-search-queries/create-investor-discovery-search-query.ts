import type { InvestorDiscoverySearchQueryRow, CreateInvestorDiscoverySearchQueryInput } from '../../model/investor-discovery-search-query';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a pending search query for a run. */
export const createInvestorDiscoverySearchQuery = async (client: CanonicalDataClient, input: CreateInvestorDiscoverySearchQueryInput): Promise<InvestorDiscoverySearchQueryRow> =>
  invokeCanonicalDataOperation<InvestorDiscoverySearchQueryRow>(client, 'createInvestorDiscoverySearchQuery', [input]);
