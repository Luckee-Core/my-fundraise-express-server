import type {
  PitchDeckIntroSlideGraphic,
  UpsertPitchDeckIntroSlideGraphicInput,
} from '../../model/pitch-deck-intro-slide-graphic';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Upserts one intro slide graphic link by `(pitchDeckId, slideKey)`. Storage invoke: upsertPitchDeckIntroSlideGraphic */
export const upsertPitchDeckIntroSlideGraphic = async (
  client: CanonicalDataClient,
  input: UpsertPitchDeckIntroSlideGraphicInput,
): Promise<PitchDeckIntroSlideGraphic> =>
  invokeCanonicalDataOperation<PitchDeckIntroSlideGraphic>(
    client,
    'upsertPitchDeckIntroSlideGraphic',
    [input],
  );
