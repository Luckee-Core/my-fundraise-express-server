import type { CreateInvestorContactInput, InvestorContactRow } from '../../model/investor-contact';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a new investor contact. */
export const createInvestorContact = async (
  client: CanonicalDataClient, input: CreateInvestorContactInput,
): Promise<InvestorContactRow> =>
invokeCanonicalDataOperation<InvestorContactRow>(client, 'createInvestorContact', [input]);
