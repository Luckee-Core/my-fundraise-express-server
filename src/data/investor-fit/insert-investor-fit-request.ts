import type { InsertInvestorFitRequestInput } from '../../model/investor-fit';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a pending investor_fit request. */
export const insertInvestorFitRequest = async (client: CanonicalDataClient, params: InsertInvestorFitRequestInput): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'insertInvestorFitRequest', [params]);
