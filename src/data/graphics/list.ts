import type { Graphic } from '../../model/graphic';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists all graphics (newest updated_at first). Storage invoke: listGraphics */
export const listGraphics = async (client: CanonicalDataClient): Promise<Graphic[]> =>
  invokeCanonicalDataOperation<Graphic[]>(client, 'listGraphics', []);
