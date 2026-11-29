import type { InvestorDiscoverySiteRow, UpsertInvestorDiscoverySiteInput } from '../../model/investor-discovery-site';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a site for a run, or bumps mention_count if the URL is already there. */
export const upsertInvestorDiscoverySite = async (client: CanonicalDataClient, input: UpsertInvestorDiscoverySiteInput): Promise<InvestorDiscoverySiteRow> =>
  invokeCanonicalDataOperation<InvestorDiscoverySiteRow>(client, 'upsertInvestorDiscoverySite', [input]);
