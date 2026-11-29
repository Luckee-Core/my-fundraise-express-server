
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Updates a firm-profile extract request after completion. */
export const updateInvestorFirmProfileExtractRequest = async (
  client: CanonicalDataClient, requestId: string,
  patch: { responseId: string; status: 'completed' | 'failed' },
): Promise<void> => {
  console.log('💾 updateInvestorFirmProfileExtractRequest', { requestId });
  await invokeCanonicalDataOperation<void>(client, 'updateInvestorFirmProfileExtractRequest', [requestId, patch]);
};
