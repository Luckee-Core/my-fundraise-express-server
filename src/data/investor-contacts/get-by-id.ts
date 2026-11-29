import type { InvestorContactRow } from '../../model/investor-contact';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Fetches one investor contact by id. */
export const getInvestorContactById = async (
  client: CanonicalDataClient, id: string,
): Promise<InvestorContactRow | null> =>
invokeCanonicalDataOperation<InvestorContactRow | null>(client, 'getInvestorContactById', [id]);
