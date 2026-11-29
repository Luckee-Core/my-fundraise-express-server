import type Anthropic from '@anthropic-ai/sdk';
import type { InvestorDiscoveryRunRow } from '../../model/investor-discovery-run';
import { getLatestBusinessContextSnapshot } from '../../data/business-context-snapshots';
import { createInvestorDiscoveryRun } from '../../data/investor-discovery-runs';
import { processCompileBusinessContextSnapshot } from '../business-context/process-compile-business-context-snapshot';
import type { CanonicalDataClient } from '../canonical-data-client/types';
import { processRunDiscovery } from './process-run-discovery';
import type { StartDiscoveryRunInput } from './types';

/**
 * Creates a run pinned to the latest business context snapshot (compiling one if none exists)
 * and starts the pipeline in the background. Returns the pending run immediately.
 */
export const processStartDiscoveryRun = async (
  client: CanonicalDataClient,
  anthropic: Anthropic,
  input: StartDiscoveryRunInput,
): Promise<InvestorDiscoveryRunRow> => {
  if (!process.env.APIFY_API_TOKEN?.trim()) {
    throw new Error('APIFY_API_TOKEN is not set on the server');
  }
  const snapshot =
    (await getLatestBusinessContextSnapshot(client, input.userId)) ??
    (await processCompileBusinessContextSnapshot(client, { userId: input.userId }));

  const run = await createInvestorDiscoveryRun(client, {
    userId: input.userId,
    inputs: input.inputs,
    businessContextSnapshotId: snapshot.id,
    maxQueries: input.maxQueries,
    resultsPerQuery: input.resultsPerQuery,
    maxPagesPerSite: input.maxPagesPerSite,
  });
  console.log('✅ processStartDiscoveryRun created', { runId: run.id, snapshotVersion: snapshot.version });

  void processRunDiscovery(client, anthropic, { runId: run.id, fromStage: 'search' });
  return run;
};
