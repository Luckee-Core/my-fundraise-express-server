import type { InvestorRow } from '../../model/investor';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists all investors ordered by created_at descending. Storage invoke: listInvestors */
export const listInvestors = async (client: CanonicalDataClient): Promise<InvestorRow[]> =>
  invokeCanonicalDataOperation<InvestorRow[]>(client, 'listInvestors', []);
