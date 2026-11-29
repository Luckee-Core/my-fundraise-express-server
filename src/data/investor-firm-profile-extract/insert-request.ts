
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a pending firm-profile extract request. */
export const insertInvestorFirmProfileExtractRequest = async (
  client: CanonicalDataClient, params: { id: string; userId: string; investorId: string; content: string },
): Promise<void> => {
  console.log('💾 insertInvestorFirmProfileExtractRequest', { params });
  await invokeCanonicalDataOperation<void>(client, 'insertInvestorFirmProfileExtractRequest', [params]);
};
