import type { InvestorRow } from '../../model/investor';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/**
 * Fetches a single investor by primary key.
 */
export const getInvestorById = async (
  client: CanonicalDataClient, id: string,
): Promise<InvestorRow | null> =>
invokeCanonicalDataOperation<InvestorRow | null>(client, 'getInvestorById', [id]);
