import type Anthropic from '@anthropic-ai/sdk';
import type { InvestorDiscoveryRunStatus } from '../../model/investor-discovery-run';
import {
  getInvestorDiscoveryRunById,
  refreshInvestorDiscoveryRunCounts,
  updateInvestorDiscoveryRun,
} from '../../data/investor-discovery-runs';
import type { CanonicalDataClient } from '../canonical-data-client/types';
import { DISCOVERY_STAGES } from './config';
import {
  isDiscoveryRunCancelRequested,
  registerDiscoveryRun,
  unregisterDiscoveryRun,
} from './discovery-run-registry';
import { processCrawlStage } from './process-crawl-stage';
import { processFitStage } from './process-fit-stage';
import { processParseStage } from './process-parse-stage';
import { processSearchStage } from './process-search-stage';
import type { DiscoveryStage } from './types';

const STAGE_STATUS: Record<DiscoveryStage, InvestorDiscoveryRunStatus> = {
  search: 'searching',
  crawl: 'crawling',
  parse: 'parsing',
  fit: 'scoring',
};

/**
 * Executes discovery stages from `fromStage` to the end, updating run status and counts after each.
 * Background job: callers fire-and-forget; progress is read with GET /runs/:id.
 * Any thrown error marks the run `failed` with the message; a cancel request stops at the next item
 * boundary and marks it `cancelled`.
 */
export const processRunDiscovery = async (
  client: CanonicalDataClient,
  anthropic: Anthropic,
  params: { runId: string; fromStage: DiscoveryStage },
): Promise<void> => {
  const { runId, fromStage } = params;
  registerDiscoveryRun(runId);
  try {
    const stages = DISCOVERY_STAGES.slice(DISCOVERY_STAGES.indexOf(fromStage));
    for (const stage of stages) {
      if (isDiscoveryRunCancelRequested(runId)) break;
      const run = await updateInvestorDiscoveryRun(client, runId, {
        status: STAGE_STATUS[stage],
        errorMessage: null,
        ...(stage === 'search' ? { startedAt: new Date().toISOString() } : {}),
      });
      if (!run) throw new Error('Run not found');
      console.log('🚀 processRunDiscovery stage', { runId, stage });
      if (stage === 'search') await processSearchStage(client, run);
      if (stage === 'crawl') await processCrawlStage(client, run);
      if (stage === 'parse') await processParseStage(client, anthropic, run);
      if (stage === 'fit') await processFitStage(client, anthropic, run);
      await refreshInvestorDiscoveryRunCounts(client, runId);
    }
    if (isDiscoveryRunCancelRequested(runId)) {
      await updateInvestorDiscoveryRun(client, runId, { status: 'cancelled', completedAt: new Date().toISOString() });
      await refreshInvestorDiscoveryRunCounts(client, runId);
      console.log('✅ processRunDiscovery cancelled', { runId });
      return;
    }
    await updateInvestorDiscoveryRun(client, runId, { status: 'completed', completedAt: new Date().toISOString() });
    const done = await getInvestorDiscoveryRunById(client, runId);
    console.log('✅ processRunDiscovery completed', {
      runId,
      candidates: done?.candidate_count,
      costUsd: done?.cost_usd,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Discovery run failed';
    console.error('❌ processRunDiscovery failed', { runId, message });
    await updateInvestorDiscoveryRun(client, runId, {
      status: 'failed',
      errorMessage: message,
      completedAt: new Date().toISOString(),
    }).catch(() => undefined);
    await refreshInvestorDiscoveryRunCounts(client, runId).catch(() => undefined);
  } finally {
    unregisterDiscoveryRun(runId);
  }
};
