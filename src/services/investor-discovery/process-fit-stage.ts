import type Anthropic from '@anthropic-ai/sdk';
import type { InvestorDiscoveryRunRow } from '../../model/investor-discovery-run';
import { getBusinessContextSnapshotById } from '../../data/business-context-snapshots';
import { listInvestorCandidatesByRunId } from '../../data/investor-candidates';
import { mapWithConcurrency } from '../../utils/async/map-with-concurrency';
import type { CanonicalDataClient } from '../canonical-data-client/types';
import { FIT } from './config';
import { isDiscoveryRunCancelRequested } from './discovery-run-registry';
import { processScoreCandidateFit } from './process-score-candidate-fit';

/**
 * Stage 4: score every open candidate (status `new`) against the snapshot pinned on the run.
 * Accepted / rejected candidates keep their existing score.
 */
export const processFitStage = async (
  client: CanonicalDataClient,
  anthropic: Anthropic,
  run: InvestorDiscoveryRunRow,
): Promise<void> => {
  const [candidates, snapshot] = await Promise.all([
    listInvestorCandidatesByRunId(client, run.id),
    run.business_context_snapshot_id
      ? getBusinessContextSnapshotById(client, run.business_context_snapshot_id)
      : Promise.resolve(null),
  ]);
  const open = candidates.filter((candidate) => candidate.status === 'new');
  console.log('🚀 processFitStage', { runId: run.id, candidates: open.length, snapshotVersion: snapshot?.version ?? null });

  await mapWithConcurrency(open, FIT.concurrency, async (candidate) => {
    if (isDiscoveryRunCancelRequested(run.id)) return;
    try {
      await processScoreCandidateFit(client, anthropic, { candidate, snapshot, inputs: run.inputs });
    } catch (error) {
      console.error('❌ processFitStage candidate failed', { candidateId: candidate.id, error });
    }
  });
};
