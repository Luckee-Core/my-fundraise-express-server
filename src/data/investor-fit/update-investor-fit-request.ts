import type { UpdateInvestorFitRequestInput } from '../../model/investor-fit';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Links a investor_fit request to its response and sets status. */
export const updateInvestorFitRequest = async (client: CanonicalDataClient, requestId: string, patch: UpdateInvestorFitRequestInput): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'updateInvestorFitRequest', [requestId, patch]);
