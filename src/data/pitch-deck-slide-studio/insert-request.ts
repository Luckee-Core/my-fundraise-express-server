
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a pitch deck slide studio user request. */
export const insertPitchDeckSlideStudioRequest = async (
  client: CanonicalDataClient, params: { id: string; userId: string; pitchDeckId: string; slideKey: string; content: string },
): Promise<void> => {
  console.log('💾 insertPitchDeckSlideStudioRequest', { params });
  await invokeCanonicalDataOperation<void>(client, 'insertPitchDeckSlideStudioRequest', [params]);
};
