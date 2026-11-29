
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a firm-profile extract exchange row. */
export const insertInvestorFirmProfileExtractExchange = async (
  client: CanonicalDataClient, params: {
    id: string;
    userId: string;
    investorId: string;
    requestId: string;
    responseId: string;
    inputTokens: number;
    outputTokens: number;
    totalTokens: number;
    modelUsed: string;
    status: 'completed' | 'failed' | 'pending';
  },
): Promise<void> => {
  console.log('💾 insertInvestorFirmProfileExtractExchange', { params });
  await invokeCanonicalDataOperation<void>(client, 'insertInvestorFirmProfileExtractExchange', [params]);
};
