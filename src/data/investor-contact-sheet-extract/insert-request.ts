
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a pending contact-sheet extract request. */
export const insertInvestorContactSheetExtractRequest = async (
  client: CanonicalDataClient, params: { id: string; userId: string; investorId: string; content: string },
): Promise<void> => {
  console.log('💾 insertInvestorContactSheetExtractRequest', { params });
  await invokeCanonicalDataOperation<void>(client, 'insertInvestorContactSheetExtractRequest', [params]);
};
