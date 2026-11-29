import type Anthropic from '@anthropic-ai/sdk';
import type { InvestorDiscoveryRunRow } from '../../model/investor-discovery-run';
import { deleteInvestorCandidatesByRunId } from '../../data/investor-candidates';
import { listInvestorDiscoverySitesByRunId } from '../../data/investor-discovery-sites';
import { listInvestors } from '../../data/investors';
import { mapWithConcurrency } from '../../utils/async/map-with-concurrency';
import { buildTargetArea } from '../../utils/investor-discovery';
import type { CanonicalDataClient } from '../canonical-data-client/types';
import { PARSE } from './config';
import { isDiscoveryRunCancelRequested } from './discovery-run-registry';
import { buildExistingInvestorIndex, processParseSite } from './process-parse-site';

/**
 * Stage 3: parse every crawled site into candidates. Clears the run's candidates first, so a re-run
 * of this stage (after prompt tuning) replaces them instead of double-counting mentions.
 * The parse ledger keeps every previous attempt.
 */
export const processParseStage = async (
  client: CanonicalDataClient,
  anthropic: Anthropic,
  run: InvestorDiscoveryRunRow,
): Promise<void> => {
  await deleteInvestorCandidatesByRunId(client, run.id);
  const [sites, investors] = await Promise.all([
    listInvestorDiscoverySitesByRunId(client, run.id),
    listInvestors(client),
  ]);
  const existing = buildExistingInvestorIndex(investors);
  const targetArea = buildTargetArea(run.inputs);
  const crawled = sites.filter((site) => site.status === 'done');
  console.log('🚀 processParseStage', { runId: run.id, sites: crawled.length, targetArea: targetArea?.label ?? null });

  const counts = await mapWithConcurrency(crawled, PARSE.concurrency, async (site) => {
    if (isDiscoveryRunCancelRequested(run.id)) return 0;
    try {
      return await processParseSite(client, anthropic, { site, existing, targetArea });
    } catch (error) {
      console.error('❌ processParseStage site failed', { siteId: site.id, error });
      return 0;
    }
  });
  console.log('✅ processParseStage', { runId: run.id, candidatesWritten: counts.reduce((a, b) => a + b, 0) });
};
