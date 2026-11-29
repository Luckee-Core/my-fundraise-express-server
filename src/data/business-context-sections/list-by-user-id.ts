import type { BusinessContextSection, BusinessContextSectionRow } from '../../model/business-context-section';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists business context sections for a user, ordered by sort_order. */
export const listBusinessContextSectionsByUserId = async (
  client: CanonicalDataClient, userId: string,
): Promise<BusinessContextSection[]> =>
invokeCanonicalDataOperation<BusinessContextSection[]>(client, 'listBusinessContextSectionsByUserId', [userId]);
