import type { InsertInvestorFitExchangeInput } from '../../model/investor-fit';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a investor_fit exchange row (tokens, model, cost). */
export const insertInvestorFitExchange = async (client: CanonicalDataClient, params: InsertInvestorFitExchangeInput): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'insertInvestorFitExchange', [params]);
