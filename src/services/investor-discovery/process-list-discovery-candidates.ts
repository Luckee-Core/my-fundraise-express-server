import { listInvestorCandidatesByRunId } from '../../data/investor-candidates';
import { listInvestorCandidateSourcesByRunId } from '../../data/investor-candidate-sources';
import type { CanonicalDataClient } from '../canonical-data-client/types';
import type { DiscoveryCandidateWithSources } from './types';

/**
 * Lists a run's candidates (best fit first) with their evidence quotes nested.
 */
export const processListDiscoveryCandidates = async (
  client: CanonicalDataClient,
  runId: string,
): Promise<DiscoveryCandidateWithSources[]> => {
  const [candidates, sources] = await Promise.all([
    listInvestorCandidatesByRunId(client, runId),
    listInvestorCandidateSourcesByRunId(client, runId),
  ]);
  return candidates.map((candidate) => ({
    ...candidate,
    sources: sources.filter((source) => source.candidate_id === candidate.id),
  }));
};
