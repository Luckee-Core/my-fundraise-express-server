import type { InvestorDiscoveryPageRow } from '../../model/investor-discovery-page';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists a site's crawled pages with content. */
export const listInvestorDiscoveryPagesBySiteId = async (client: CanonicalDataClient, siteId: string): Promise<InvestorDiscoveryPageRow[]> =>
  invokeCanonicalDataOperation<InvestorDiscoveryPageRow[]>(client, 'listInvestorDiscoveryPagesBySiteId', [siteId]);
