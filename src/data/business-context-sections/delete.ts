
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Deletes a business context section (cascades facts). */
export const deleteBusinessContextSection = async (
  client: CanonicalDataClient, id: string,
): Promise<void> => {
  console.log('💾 deleteBusinessContextSection', { id });
  await invokeCanonicalDataOperation<void>(client, 'deleteBusinessContextSection', [id]);
};
