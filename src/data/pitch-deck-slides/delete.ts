
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Deletes a pitch deck slide by id. */
export const deletePitchDeckSlide = async (
  client: CanonicalDataClient, id: string,
): Promise<void> => {
  console.log('💾 deletePitchDeckSlide', { id });
  await invokeCanonicalDataOperation<void>(client, 'deletePitchDeckSlide', [id]);
};
