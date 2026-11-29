import type { InvestorCandidateRow, UpsertInvestorCandidateInput } from '../../model/investor-candidate';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a candidate, or merges into the run's existing row with the same dedupe_key. */
export const upsertInvestorCandidate = async (client: CanonicalDataClient, input: UpsertInvestorCandidateInput): Promise<InvestorCandidateRow> =>
  invokeCanonicalDataOperation<InvestorCandidateRow>(client, 'upsertInvestorCandidate', [input]);
