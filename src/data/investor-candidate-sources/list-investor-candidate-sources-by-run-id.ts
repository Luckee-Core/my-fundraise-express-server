import type { InvestorCandidateSourceWithPage } from '../../model/investor-candidate-source';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists evidence for every candidate in a run, joined with page URL/title. */
export const listInvestorCandidateSourcesByRunId = async (client: CanonicalDataClient, runId: string): Promise<InvestorCandidateSourceWithPage[]> =>
  invokeCanonicalDataOperation<InvestorCandidateSourceWithPage[]>(client, 'listInvestorCandidateSourcesByRunId', [runId]);
