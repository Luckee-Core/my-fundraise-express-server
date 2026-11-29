import type { PitchDeckSlideStudioRequestRow } from '../../model/pitch-deck-slide-studio';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Loads studio request rows by ids. */
export const listPitchDeckSlideStudioRequestsByIds = async (
  client: CanonicalDataClient, ids: string[],
): Promise<PitchDeckSlideStudioRequestRow[]> =>
invokeCanonicalDataOperation<PitchDeckSlideStudioRequestRow[]>(client, 'listPitchDeckSlideStudioRequestsByIds', [ids]);
