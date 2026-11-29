import type { BusinessFact } from '../../model/business-fact';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

type ListBusinessFactsOptions = {
  sectionId?: string;
};

/** Lists business facts for a user, optionally filtered by section. */
export const listBusinessFactsByUserId = async (
  client: CanonicalDataClient, userId: string,
  options: ListBusinessFactsOptions = {},
): Promise<BusinessFact[]> =>
invokeCanonicalDataOperation<BusinessFact[]>(client, 'listBusinessFactsByUserId', [userId, options]);
