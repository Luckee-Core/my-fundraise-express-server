import type { UpdateInvestorParseRequestInput } from '../../model/investor-parse';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Links a investor_parse request to its response and sets status. */
export const updateInvestorParseRequest = async (client: CanonicalDataClient, requestId: string, patch: UpdateInvestorParseRequestInput): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'updateInvestorParseRequest', [requestId, patch]);
