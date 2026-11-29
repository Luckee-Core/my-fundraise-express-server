import type { InvestorContactRow } from '../../model/investor-contact';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/**
 * Lists investor contacts, optionally filtered by investor_id.
 */
export const listInvestorContactsByInvestorId = async (
  client: CanonicalDataClient, investorId?: string,
): Promise<InvestorContactRow[]> =>
  invokeCanonicalDataOperation<InvestorContactRow[]>(client, 'listInvestorContactsByInvestorId', [investorId]);
