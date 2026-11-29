import type { InvestorCandidateRow, UpdateInvestorCandidateInput } from '../../model/investor-candidate';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Patches review status, match, or fit fields on a candidate. */
export const updateInvestorCandidate = async (client: CanonicalDataClient, id: string, patch: UpdateInvestorCandidateInput): Promise<InvestorCandidateRow | null> =>
  invokeCanonicalDataOperation<InvestorCandidateRow | null>(client, 'updateInvestorCandidate', [id, patch]);
