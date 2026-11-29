import type { InvestorCandidateRow } from '../../model/investor-candidate';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists a run's candidates, best fit then most mentioned first. */
export const listInvestorCandidatesByRunId = async (client: CanonicalDataClient, runId: string): Promise<InvestorCandidateRow[]> =>
  invokeCanonicalDataOperation<InvestorCandidateRow[]>(client, 'listInvestorCandidatesByRunId', [runId]);
