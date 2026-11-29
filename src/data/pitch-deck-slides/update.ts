import type { PitchDeckSlideRow, UpdatePitchDeckSlideInput } from '../../model/pitch-deck-slide';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Updates a pitch deck slide by id. */
export const updatePitchDeckSlide = async (
  client: CanonicalDataClient, input: UpdatePitchDeckSlideInput,
): Promise<PitchDeckSlideRow> =>
invokeCanonicalDataOperation<PitchDeckSlideRow>(client, 'updatePitchDeckSlide', [input]);
