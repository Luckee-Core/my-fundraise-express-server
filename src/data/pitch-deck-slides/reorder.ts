import type { ReorderPitchDeckSlidesInput } from '../../model/pitch-deck-slide';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Bulk-updates slide positions for a deck in the given order. */
export const reorderPitchDeckSlides = async (
  client: CanonicalDataClient, input: ReorderPitchDeckSlidesInput,
): Promise<void> => {
  console.log('💾 reorderPitchDeckSlides', { input });
  await invokeCanonicalDataOperation<void>(client, 'reorderPitchDeckSlides', [input]);
};
