
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a pitch deck slide studio response row. */
export const insertPitchDeckSlideStudioResponse = async (
  client: CanonicalDataClient, id: string,
  structured: Record<string, unknown>,
): Promise<void> => {
  console.log('💾 insertPitchDeckSlideStudioResponse', { id });
  await invokeCanonicalDataOperation<void>(client, 'insertPitchDeckSlideStudioResponse', [id, structured]);
};
