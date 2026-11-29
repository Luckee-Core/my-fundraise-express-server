
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Updates a contact-sheet extract request after completion. */
export const updateInvestorContactSheetExtractRequest = async (
  client: CanonicalDataClient, requestId: string,
  patch: { responseId: string; status: 'completed' | 'failed' },
): Promise<void> => {
  console.log('💾 updateInvestorContactSheetExtractRequest', { requestId });
  await invokeCanonicalDataOperation<void>(client, 'updateInvestorContactSheetExtractRequest', [requestId, patch]);
};
