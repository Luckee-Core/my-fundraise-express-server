
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Deletes a business fact by id. */
export const deleteBusinessFact = async (
  client: CanonicalDataClient, id: string,
): Promise<void> => {
  console.log('💾 deleteBusinessFact', { id });
  await invokeCanonicalDataOperation<void>(client, 'deleteBusinessFact', [id]);
};
