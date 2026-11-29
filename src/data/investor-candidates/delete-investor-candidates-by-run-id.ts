import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Deletes a run's candidates (sources and fit ledger cascade) before a re-parse. */
export const deleteInvestorCandidatesByRunId = async (client: CanonicalDataClient, runId: string): Promise<number> =>
  invokeCanonicalDataOperation<number>(client, 'deleteInvestorCandidatesByRunId', [runId]);
