
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Deletes an investor contact by id. */
export const deleteInvestorContact = async (
  client: CanonicalDataClient, id: string,
): Promise<void> => {
  console.log('💾 deleteInvestorContact', { id });
  await invokeCanonicalDataOperation<void>(client, 'deleteInvestorContact', [id]);
};
