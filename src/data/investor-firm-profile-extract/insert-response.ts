
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a firm-profile extract response row. */
export const insertInvestorFirmProfileExtractResponse = async (
  client: CanonicalDataClient, id: string,
  structured: unknown,
): Promise<void> => {
  console.log('💾 insertInvestorFirmProfileExtractResponse', { id });
  await invokeCanonicalDataOperation<void>(client, 'insertInvestorFirmProfileExtractResponse', [id, structured]);
};
