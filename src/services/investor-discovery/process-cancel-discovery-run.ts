import type { InvestorDiscoveryRunRow } from '../../model/investor-discovery-run';
import { getInvestorDiscoveryRunById, updateInvestorDiscoveryRun } from '../../data/investor-discovery-runs';
import type { CanonicalDataClient } from '../canonical-data-client/types';
import { requestDiscoveryRunCancel } from './discovery-run-registry';

const ACTIVE_STATUSES = ['pending', 'searching', 'crawling', 'parsing', 'scoring'];

/**
 * Stops a run. Executing in this process → sets the cancel flag (stages stop at the next item and the
 * orchestrator marks it `cancelled`). Not executing (e.g. orphaned by a server restart) but still
 * marked active → marks it `cancelled` directly. Finished runs are returned unchanged.
 */
export const processCancelDiscoveryRun = async (
  client: CanonicalDataClient,
  runId: string,
): Promise<InvestorDiscoveryRunRow> => {
  const run = await getInvestorDiscoveryRunById(client, runId);
  if (!run) throw new Error('Run not found');
  if (requestDiscoveryRunCancel(runId)) return run;
  if (!ACTIVE_STATUSES.includes(run.status)) return run;
  const updated = await updateInvestorDiscoveryRun(client, runId, {
    status: 'cancelled',
    errorMessage: 'Stopped (the run was no longer executing, e.g. after a server restart)',
    completedAt: new Date().toISOString(),
  });
  return updated ?? run;
};
