import type { PitchDeckSlideRow } from '../../model/pitch-deck-slide';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Fetches one slide by deck id and template_key. */
export const getPitchDeckSlideByDeckAndTemplateKey = async (
  client: CanonicalDataClient, pitchDeckId: string,
  templateKey: string,
): Promise<PitchDeckSlideRow | null> =>
invokeCanonicalDataOperation<PitchDeckSlideRow | null>(client, 'getPitchDeckSlideByDeckAndTemplateKey', [pitchDeckId, templateKey]);
