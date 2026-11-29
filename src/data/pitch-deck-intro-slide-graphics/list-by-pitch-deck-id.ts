import type { PitchDeckIntroSlideGraphic, PitchDeckIntroSlideGraphicRow } from '../../model/pitch-deck-intro-slide-graphic';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists intro slide graphics for one pitch deck. */
export const listPitchDeckIntroSlideGraphicsByPitchDeckId = async (
  client: CanonicalDataClient, pitchDeckId: string,
): Promise<PitchDeckIntroSlideGraphic[]> =>
invokeCanonicalDataOperation<PitchDeckIntroSlideGraphic[]>(client, 'listPitchDeckIntroSlideGraphicsByPitchDeckId', [pitchDeckId]);
