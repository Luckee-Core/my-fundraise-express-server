import type { InvestorRow, UpdateInvestorInput } from '../../model/investor';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/**
 * Updates an investor row by id.
 */
export const updateInvestor = async (
  client: CanonicalDataClient, id: string,
  input: UpdateInvestorInput,
): Promise<InvestorRow> =>
invokeCanonicalDataOperation<InvestorRow>(client, 'updateInvestor', [id, input]);
