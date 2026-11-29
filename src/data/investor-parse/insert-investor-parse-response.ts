import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a investor_parse response row. */
export const insertInvestorParseResponse = async (client: CanonicalDataClient, id: string, structured: unknown): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'insertInvestorParseResponse', [id, structured]);
