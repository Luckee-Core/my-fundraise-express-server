import type Anthropic from '@anthropic-ai/sdk';
import { randomUUID } from 'node:crypto';
import type { BusinessContextSnapshotRow } from '../../model/business-context-snapshot';
import type { InvestorCandidateRow } from '../../model/investor-candidate';
import type { InvestorDiscoveryRunInputs } from '../../model/investor-discovery-run';
import { updateInvestorCandidate } from '../../data/investor-candidates';
import { listInvestorCandidateSourcesByCandidateId } from '../../data/investor-candidate-sources';
import { addInvestorDiscoveryRunCost } from '../../data/investor-discovery-runs';
import {
  insertInvestorFitExchange,
  insertInvestorFitRequest,
  insertInvestorFitResponse,
  updateInvestorFitRequest,
} from '../../data/investor-fit';
import { generateStructured } from '../ai';
import type { CanonicalDataClient } from '../canonical-data-client/types';
import { FIT } from './config';
import { INVESTOR_FIT_SCHEMA, INVESTOR_FIT_SYSTEM_PROMPT } from './investor-fit-prompt';
import type { FitOutput } from './types';

/** Formats the fit prompt: business context, search intent, then the investor + evidence. */
const buildFitContent = (
  snapshot: BusinessContextSnapshotRow | null,
  inputs: InvestorDiscoveryRunInputs,
  candidate: InvestorCandidateRow,
  quotes: Array<{ quote: string; url: string | null }>,
): string => {
  const investor = {
    name: candidate.name,
    type: candidate.investor_type,
    firm: candidate.firm,
    location: candidate.location,
    stages: candidate.stages,
    sectors: candidate.sectors,
    check_size: candidate.check_size,
    website: candidate.website,
    people: candidate.people,
    mentioned_in_sources: candidate.mention_count,
  };
  return [
    snapshot ? snapshot.content_md : '# Business context\n\n(No business context recorded.)',
    `# This search\n\n${JSON.stringify(inputs, null, 2)}`,
    `# Investor\n\n${JSON.stringify(investor, null, 2)}`,
    `# Evidence\n\n${quotes.map((q) => `- "${q.quote}"${q.url ? ` (${q.url})` : ''}`).join('\n')}`,
  ].join('\n\n');
};

/**
 * Scores one candidate against the run's pinned business context snapshot, writes the fit ledger,
 * and stores `fit_score` + `fit_response_id` on the candidate.
 */
export const processScoreCandidateFit = async (
  client: CanonicalDataClient,
  anthropic: Anthropic,
  params: {
    candidate: InvestorCandidateRow;
    snapshot: BusinessContextSnapshotRow | null;
    inputs: InvestorDiscoveryRunInputs;
  },
): Promise<void> => {
  const { candidate, snapshot, inputs } = params;
  const sources = await listInvestorCandidateSourcesByCandidateId(client, candidate.id);
  const content = buildFitContent(
    snapshot,
    inputs,
    candidate,
    sources.slice(0, FIT.maxQuotes).map((source) => ({ quote: source.quote, url: source.page_url })),
  );

  const requestId = randomUUID();
  await insertInvestorFitRequest(client, {
    id: requestId,
    userId: candidate.user_id,
    candidateId: candidate.id,
    businessContextSnapshotId: snapshot?.id ?? null,
    content,
  });

  const result = await generateStructured<FitOutput>(anthropic, {
    messageType: 'investor_fit',
    systemPrompt: INVESTOR_FIT_SYSTEM_PROMPT,
    userMessage: content,
    schema: INVESTOR_FIT_SCHEMA as unknown as Record<string, unknown>,
  });

  const status = result.output ? 'completed' : 'failed';
  const responseId = randomUUID();
  await insertInvestorFitResponse(client, responseId, result.output ?? { stopReason: result.stopReason });
  await insertInvestorFitExchange(client, {
    id: randomUUID(),
    userId: candidate.user_id,
    candidateId: candidate.id,
    requestId,
    responseId,
    inputTokens: result.usage.input_tokens,
    outputTokens: result.usage.output_tokens,
    totalTokens: result.usage.input_tokens + result.usage.output_tokens,
    modelUsed: result.model,
    costUsd: result.costUsd,
    status,
    errorMessage: result.output ? null : `No usable output (stop_reason: ${result.stopReason})`,
  });
  await updateInvestorFitRequest(client, requestId, { responseId, status });
  await addInvestorDiscoveryRunCost(client, candidate.run_id, result.costUsd);

  if (result.output) {
    const score = Math.max(0, Math.min(100, Math.round(result.output.score)));
    await updateInvestorCandidate(client, candidate.id, { fitScore: score, fitResponseId: responseId });
  }
};
