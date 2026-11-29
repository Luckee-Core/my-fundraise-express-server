
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a contact-sheet extract response row. */
export const insertInvestorContactSheetExtractResponse = async (
  client: CanonicalDataClient, id: string,
  structured: unknown,
): Promise<void> => {
  console.log('💾 insertInvestorContactSheetExtractResponse', { id });
  await invokeCanonicalDataOperation<void>(client, 'insertInvestorContactSheetExtractResponse', [id, structured]);
};
