import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a investor_fit response row. */
export const insertInvestorFitResponse = async (client: CanonicalDataClient, id: string, structured: unknown): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'insertInvestorFitResponse', [id, structured]);
