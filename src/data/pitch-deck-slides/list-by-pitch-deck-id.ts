import type { PitchDeckSlideRow } from '../../model/pitch-deck-slide';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists slides for a pitch deck ordered by position. */
export const listPitchDeckSlidesByPitchDeckId = async (
  client: CanonicalDataClient, pitchDeckId: string,
): Promise<PitchDeckSlideRow[]> =>
invokeCanonicalDataOperation<PitchDeckSlideRow[]>(client, 'listPitchDeckSlidesByPitchDeckId', [pitchDeckId]);
