import type { InsertInvestorParseRequestInput } from '../../model/investor-parse';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a pending investor_parse request. */
export const insertInvestorParseRequest = async (client: CanonicalDataClient, params: InsertInvestorParseRequestInput): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'insertInvestorParseRequest', [params]);
