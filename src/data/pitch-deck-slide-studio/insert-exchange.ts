
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a pitch deck slide studio exchange row. */
export const insertPitchDeckSlideStudioExchange = async (
  client: CanonicalDataClient, params: {
    id: string;
    userId: string;
    pitchDeckId: string;
    slideKey: string;
    requestId: string;
    responseId: string;
    inputTokens: number;
    outputTokens: number;
    totalTokens: number;
    modelUsed: string;
    status: 'completed' | 'failed' | 'pending';
    errorMessage?: string | null;
  },
): Promise<void> => {
  console.log('💾 insertPitchDeckSlideStudioExchange', { params });
  await invokeCanonicalDataOperation<void>(client, 'insertPitchDeckSlideStudioExchange', [params]);
};
