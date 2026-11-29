import type { PitchDeckRow, UpdatePitchDeckInput } from '../../model/pitch-deck';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Updates a pitch deck by id. */
export const updatePitchDeck = async (
  client: CanonicalDataClient, id: string,
  input: UpdatePitchDeckInput,
): Promise<PitchDeckRow> =>
invokeCanonicalDataOperation<PitchDeckRow>(client, 'updatePitchDeck', [id, input]);
