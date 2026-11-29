import type { Graphic, UpdateGraphicDetailsInput } from '../../model/graphic';
import { getGraphicById } from './get-by-id';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Updates title and canvas dimensions for one graphic. */
export const updateGraphicDetails = async (
  client: CanonicalDataClient, graphicId: string,
  patch: UpdateGraphicDetailsInput,
): Promise<Graphic | null> =>
invokeCanonicalDataOperation<Graphic | null>(client, 'updateGraphicDetails', [graphicId, patch]);
