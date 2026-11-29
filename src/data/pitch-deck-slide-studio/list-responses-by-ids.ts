import type { PitchDeckSlideStudioResponseRow } from '../../model/pitch-deck-slide-studio';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Loads studio response rows by ids. */
export const listPitchDeckSlideStudioResponsesByIds = async (
  client: CanonicalDataClient, ids: string[],
): Promise<PitchDeckSlideStudioResponseRow[]> =>
invokeCanonicalDataOperation<PitchDeckSlideStudioResponseRow[]>(client, 'listPitchDeckSlideStudioResponsesByIds', [ids]);
