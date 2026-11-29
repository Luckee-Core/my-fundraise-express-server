import { getPitchDeckById } from './get-by-id';
import type { PitchDeckRow } from '../../model/pitch-deck';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Creates a new version row from an existing pitch deck. */
export const createPitchDeckVersion = async (
  client: CanonicalDataClient, id: string,
): Promise<PitchDeckRow> =>
invokeCanonicalDataOperation<PitchDeckRow>(client, 'createPitchDeckVersion', [id]);
