import { listInvestorDiscoveryRunsByStatuses, updateInvestorDiscoveryRun } from '../../data/investor-discovery-runs';
import type { CanonicalDataClient } from '../canonical-data-client/types';

const INTERRUPTED_MESSAGE =
  'Interrupted by a server restart. Re-read sites / Re-extract / Re-score resume from saved data; start a new search if it stopped during Google searches.';

/**
 * Startup recovery (express ADR 013): a freshly started process executes no runs, so any run still
 * marked active in storage was cut off by a restart (crash, deploy, or a nodemon reload). Marks each
 * `failed` with a resumable message. Returns how many were recovered; never throws.
 */
export const processRecoverInterruptedDiscoveryRuns = async (client: CanonicalDataClient): Promise<number> => {
  try {
    const stuck = await listInvestorDiscoveryRunsByStatuses(client, ['pending', 'searching', 'crawling', 'parsing', 'scoring']);
    for (const run of stuck) {
      await updateInvestorDiscoveryRun(client, run.id, {
        status: 'failed',
        errorMessage: `${INTERRUPTED_MESSAGE} (was ${run.status})`,
        completedAt: new Date().toISOString(),
      });
    }
    if (stuck.length) console.log('✅ [recoverInterruptedDiscoveryRuns] Marked interrupted runs failed', { count: stuck.length });
    return stuck.length;
  } catch (error) {
    console.error('❌ [recoverInterruptedDiscoveryRuns] Could not check for interrupted runs (is storage up?)', error);
    return 0;
  }
};
