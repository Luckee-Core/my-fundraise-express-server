import type { InvestorContactRow, UpdateInvestorContactInput } from '../../model/investor-contact';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Updates an investor contact by id. */
export const updateInvestorContact = async (
  client: CanonicalDataClient, id: string,
  input: UpdateInvestorContactInput,
): Promise<InvestorContactRow> =>
invokeCanonicalDataOperation<InvestorContactRow>(client, 'updateInvestorContact', [id, input]);
