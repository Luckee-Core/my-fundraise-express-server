import type { CreateInvestorInput, InvestorRow } from '../../model/investor';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/**
 * Inserts a new investor row.
 */
export const createInvestor = async (
  client: CanonicalDataClient, input: CreateInvestorInput,
): Promise<InvestorRow> =>
invokeCanonicalDataOperation<InvestorRow>(client, 'createInvestor', [input]);
