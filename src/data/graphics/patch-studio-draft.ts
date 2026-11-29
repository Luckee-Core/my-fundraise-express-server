import type { Graphic, GraphicGenerationStatus } from '../../model/graphic';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Merges TSX into metadata.studioDraft for one graphic. Storage invoke: patchGraphicStudioDraft */
export const patchGraphicStudioDraft = async (
  client: CanonicalDataClient,
  graphicId: string,
  tsx: string,
): Promise<Graphic | null> =>
  invokeCanonicalDataOperation<Graphic | null>(client, 'patchGraphicStudioDraft', [graphicId, tsx]);

/** Patches generation-related metadata fields on a graphic. Storage invoke: patchGraphicGenerationMetadata */
export const patchGraphicGenerationMetadata = async (
  client: CanonicalDataClient,
  graphicId: string,
  patch: {
    generationStatus?: GraphicGenerationStatus;
    generationError?: string | null;
    cursorAgentId?: string | null;
  },
): Promise<Graphic | null> =>
  invokeCanonicalDataOperation<Graphic | null>(client, 'patchGraphicGenerationMetadata', [
    graphicId,
    patch,
  ]);
