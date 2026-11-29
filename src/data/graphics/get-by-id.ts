import { GRAPHIC_SELECT_COLUMNS, type Graphic, type GraphicRow } from '../../model/graphic';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Fetches one graphic by id. */
export const getGraphicById = async (
  client: CanonicalDataClient, graphicId: string,
): Promise<Graphic | null> =>
invokeCanonicalDataOperation<Graphic | null>(client, 'getGraphicById', [graphicId]);
