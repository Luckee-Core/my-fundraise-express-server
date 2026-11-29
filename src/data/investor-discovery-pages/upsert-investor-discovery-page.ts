import type { InvestorDiscoveryPageRow, UpsertInvestorDiscoveryPageInput } from '../../model/investor-discovery-page';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts or refreshes a crawled page (unique per site + URL). */
export const upsertInvestorDiscoveryPage = async (client: CanonicalDataClient, input: UpsertInvestorDiscoveryPageInput): Promise<InvestorDiscoveryPageRow> =>
  invokeCanonicalDataOperation<InvestorDiscoveryPageRow>(client, 'upsertInvestorDiscoveryPage', [input]);
