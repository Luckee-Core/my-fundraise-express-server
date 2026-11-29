import type { CanonicalDataClient } from '../canonical-data-client/types';
import { seedDeckEBusinessContext } from '../../utils/business-context/seed-deck-e-business-context';
import { seedDeckEPitchDeck } from '../../utils/business-context/seed-deck-e-pitch-deck';

export type ProcessSeedDeckEInput = {
  userId: string;
  includePitchDeck?: boolean;
};

export type ProcessSeedDeckEResult = {
  businessContext: { sectionsCreated: number; factsUpserted: number };
  pitchDeck?: { pitchDeckId: string; slidesUpserted: number };
};

/** Seeds Deck E business context and optionally the pitch deck. */
export const processSeedDeckE = async (
  client: CanonicalDataClient,
  input: ProcessSeedDeckEInput,
): Promise<ProcessSeedDeckEResult> => {
  const businessContext = await seedDeckEBusinessContext(client, input.userId);
  const result: ProcessSeedDeckEResult = { businessContext };
  if (input.includePitchDeck) {
    result.pitchDeck = await seedDeckEPitchDeck(client, input.userId);
  }
  return result;
};
