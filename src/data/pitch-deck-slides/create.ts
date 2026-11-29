import type { CreatePitchDeckSlideInput, PitchDeckSlideRow } from '../../model/pitch-deck-slide';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a new pitch deck slide row. */
export const createPitchDeckSlide = async (
  client: CanonicalDataClient, input: CreatePitchDeckSlideInput,
): Promise<PitchDeckSlideRow> =>
invokeCanonicalDataOperation<PitchDeckSlideRow>(client, 'createPitchDeckSlide', [input]);
