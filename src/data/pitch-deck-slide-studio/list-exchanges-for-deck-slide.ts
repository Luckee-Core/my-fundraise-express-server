import type { PitchDeckSlideStudioExchangeRow } from '../../model/pitch-deck-slide-studio';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists exchanges for a deck + slide (newest first). */
export const listPitchDeckSlideStudioExchangesForDeckSlide = async (
  client: CanonicalDataClient, pitchDeckId: string,
  slideKey: string,
  limit: number,
): Promise<PitchDeckSlideStudioExchangeRow[]> =>
invokeCanonicalDataOperation<PitchDeckSlideStudioExchangeRow[]>(client, 'listPitchDeckSlideStudioExchangesForDeckSlide', [pitchDeckId, slideKey, limit]);
