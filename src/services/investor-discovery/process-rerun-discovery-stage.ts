import type Anthropic from '@anthropic-ai/sdk';
import type { InvestorDiscoveryRunRow } from '../../model/investor-discovery-run';
import { getInvestorDiscoveryRunById } from '../../data/investor-discovery-runs';
import type { CanonicalDataClient } from '../canonical-data-client/types';
import { isDiscoveryRunActive } from './discovery-run-registry';
import { processRunDiscovery } from './process-run-discovery';
import type { DiscoveryStage } from './types';

/**
 * Re-runs a saved run from `crawl`, `parse`, or `fit` onward without searching again — for tuning
 * the crawler or prompts, or resuming a run interrupted by a server restart. Runs in the background.
 */
export const processRerunDiscoveryStage = async (
  client: CanonicalDataClient,
  anthropic: Anthropic,
  params: { runId: string; stage: Exclude<DiscoveryStage, 'search'> },
): Promise<InvestorDiscoveryRunRow> => {
  const run = await getInvestorDiscoveryRunById(client, params.runId);
  if (!run) throw new Error('Run not found');
  if (isDiscoveryRunActive(run.id)) throw new Error('Run is already in progress');
  void processRunDiscovery(client, anthropic, { runId: run.id, fromStage: params.stage });
  return run;
};
