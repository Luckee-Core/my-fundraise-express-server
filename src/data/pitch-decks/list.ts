import type { PitchDeckRow } from '../../model/pitch-deck';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists pitch decks. Storage invoke: listPitchDecks */
export const listPitchDecks = async (client: CanonicalDataClient): Promise<PitchDeckRow[]> =>
  invokeCanonicalDataOperation<PitchDeckRow[]>(client, 'listPitchDecks', []);
