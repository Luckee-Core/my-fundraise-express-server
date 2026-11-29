import type { CreateInvestorDiscoverySearchResultInput } from '../../model/investor-discovery-search-result';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Bulk-inserts ranked results for one query; returns inserted count. */
export const createInvestorDiscoverySearchResults = async (client: CanonicalDataClient, rows: CreateInvestorDiscoverySearchResultInput[]): Promise<number> =>
  invokeCanonicalDataOperation<number>(client, 'createInvestorDiscoverySearchResults', [rows]);
