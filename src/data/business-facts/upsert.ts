import type { BusinessFact, BusinessFactRow, UpsertBusinessFactInput } from '../../model/business-fact';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Upserts one business fact by (user_id, section_id, fact_key). */
export const upsertBusinessFact = async (
  client: CanonicalDataClient, input: UpsertBusinessFactInput,
): Promise<BusinessFact> =>
invokeCanonicalDataOperation<BusinessFact>(client, 'upsertBusinessFact', [input]);
