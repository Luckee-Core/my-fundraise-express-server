
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Deletes a graphic by id. */
export const deleteGraphic = async (
  client: CanonicalDataClient, graphicId: string,
): Promise<void> => {
  console.log('💾 deleteGraphic', { graphicId });
  await invokeCanonicalDataOperation<void>(client, 'deleteGraphic', [graphicId]);
};
