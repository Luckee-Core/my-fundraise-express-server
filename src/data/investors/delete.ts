
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/**
 * Deletes an investor row by id.
 */
export const deleteInvestor = async (
  client: CanonicalDataClient, id: string,
): Promise<void> => {
  console.log('💾 deleteInvestor', { id });
  await invokeCanonicalDataOperation<void>(client, 'deleteInvestor', [id]);
};
