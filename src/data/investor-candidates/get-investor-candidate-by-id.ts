import type { InvestorCandidateRow } from '../../model/investor-candidate';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Fetches a candidate by primary key. */
export const getInvestorCandidateById = async (client: CanonicalDataClient, id: string): Promise<InvestorCandidateRow | null> =>
  invokeCanonicalDataOperation<InvestorCandidateRow | null>(client, 'getInvestorCandidateById', [id]);
