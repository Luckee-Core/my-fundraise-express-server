import type { CreatePitchDeckInput, PitchDeckRow } from '../../model/pitch-deck';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a new pitch deck. */
export const createPitchDeck = async (
  client: CanonicalDataClient, input: CreatePitchDeckInput,
): Promise<PitchDeckRow> =>
invokeCanonicalDataOperation<PitchDeckRow>(client, 'createPitchDeck', [input]);
