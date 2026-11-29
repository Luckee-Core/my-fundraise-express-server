import type { InsertInvestorParseExchangeInput } from '../../model/investor-parse';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a investor_parse exchange row (tokens, model, cost). */
export const insertInvestorParseExchange = async (client: CanonicalDataClient, params: InsertInvestorParseExchangeInput): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'insertInvestorParseExchange', [params]);
