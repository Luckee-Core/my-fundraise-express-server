import type { PitchDeckRow } from '../../model/pitch-deck';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Fetches one pitch deck by id. */
export const getPitchDeckById = async (
  client: CanonicalDataClient, id: string,
): Promise<PitchDeckRow | null> =>
invokeCanonicalDataOperation<PitchDeckRow | null>(client, 'getPitchDeckById', [id]);
