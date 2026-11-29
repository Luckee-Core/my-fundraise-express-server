import { randomUUID } from 'node:crypto';
import type { CreateGraphicInput, Graphic } from '../../model/graphic';
import { getGraphicById } from './get-by-id';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a new graphic row. */
export const createGraphic = async (
  client: CanonicalDataClient, input: CreateGraphicInput,
): Promise<Graphic> =>
invokeCanonicalDataOperation<Graphic>(client, 'createGraphic', [input]);
