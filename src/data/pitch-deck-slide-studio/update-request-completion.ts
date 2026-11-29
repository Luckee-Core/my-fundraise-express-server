
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Marks a studio request completed with exchange + response ids. */
export const updatePitchDeckSlideStudioRequestCompletion = async (
  client: CanonicalDataClient, requestId: string,
  patch: { exchangeId: string; responseId: string; status: 'completed' | 'failed' },
): Promise<void> => {
  console.log('💾 updatePitchDeckSlideStudioRequestCompletion', { requestId });
  await invokeCanonicalDataOperation<void>(client, 'updatePitchDeckSlideStudioRequestCompletion', [requestId, patch]);
};
