import type Anthropic from '@anthropic-ai/sdk';
import { randomUUID } from 'node:crypto';
import type { InvestorRow } from '../../model/investor';
import type { InvestorDiscoveryPageRow } from '../../model/investor-discovery-page';
import type { InvestorDiscoverySiteRow } from '../../model/investor-discovery-site';
import { upsertInvestorCandidate } from '../../data/investor-candidates';
import { createInvestorCandidateSource } from '../../data/investor-candidate-sources';
import { listInvestorDiscoveryPagesBySiteId } from '../../data/investor-discovery-pages';
import { addInvestorDiscoveryRunCost } from '../../data/investor-discovery-runs';
import {
  insertInvestorParseExchange,
  insertInvestorParseRequest,
  insertInvestorParseResponse,
  updateInvestorParseRequest,
} from '../../data/investor-parse';
import { buildDedupeKey, mentionsTargetArea, normalizeInvestorName, type TargetArea } from '../../utils/investor-discovery';
import { extractDomain } from '../../utils/web-crawl';
import { generateStructured } from '../ai';
import type { CanonicalDataClient } from '../canonical-data-client/types';
import { PARSE } from './config';
import { buildInvestorParseSystemPrompt, INVESTOR_PARSE_SCHEMA } from './investor-parse-prompt';
import type { ParsedInvestor, ParseOutput } from './types';

/** Lookup of existing CRM investors so candidates can be flagged "already in your pipeline". */
export type ExistingInvestorIndex = {
  byDomain: Map<string, string>;
  byName: Map<string, string>;
};

/** Builds the existing-investor index once per parse stage. */
export const buildExistingInvestorIndex = (investors: InvestorRow[]): ExistingInvestorIndex => {
  const byDomain = new Map<string, string>();
  const byName = new Map<string, string>();
  for (const investor of investors) {
    const domain = investor.website ? extractDomain(investor.website) : '';
    if (domain) byDomain.set(domain, investor.id);
    for (const name of [investor.name, investor.firm]) {
      const key = name ? normalizeInvestorName(name) : '';
      if (key) byName.set(key, investor.id);
    }
  }
  return { byDomain, byName };
};

const squash = (text: string): string => text.toLowerCase().replace(/\s+/g, ' ').trim();

/** Formats pages into one prompt, newest-first budget order: entry page, then team/thesis/about/portfolio. */
const buildParseContent = (site: InvestorDiscoverySiteRow, pages: InvestorDiscoveryPageRow[]): string => {
  let budget = PARSE.maxContentChars;
  const blocks: string[] = [`Site: ${site.url} (${site.site_kind})`];
  for (const page of pages) {
    if (!page.content_text || budget <= 0) continue;
    const text = page.content_text.slice(0, budget);
    budget -= text.length;
    blocks.push(
      `[page:${page.id}] ${page.url}\nKind: ${page.page_kind}${page.published_at ? `\nPublished: ${page.published_at}` : ''}\n\n${text}`,
    );
  }
  return blocks.join('\n\n---\n\n');
};

/**
 * Finds the page a quote really came from. Returns null when the quote isn't in any page
 * (a hallucinated or paraphrased quote), which drops the candidate.
 */
const findPageWithQuote = (
  rawQuote: string,
  pages: InvestorDiscoveryPageRow[],
  preferredPageId?: string,
): InvestorDiscoveryPageRow | null => {
  const quote = squash(rawQuote);
  if (quote.length < 12) return null;
  const preferred = pages.find((page) => page.id === preferredPageId);
  if (preferred?.content_text && squash(preferred.content_text).includes(quote)) return preferred;
  return pages.find((page) => page.content_text && squash(page.content_text).includes(quote)) ?? null;
};

/**
 * Local-only runs keep an investor only when its stated location is in the target area, or the
 * model's `target_area_evidence` quote is verbatim on a page and names the area. Returns the
 * evidence page (or null when location alone qualified) and whether the investor passes.
 */
const checkTargetArea = (
  investor: ParsedInvestor,
  pages: InvestorDiscoveryPageRow[],
  area: TargetArea | null,
): { passes: boolean; evidencePage: InvestorDiscoveryPageRow | null } => {
  const evidence = investor.target_area_evidence?.trim() ?? '';
  const evidencePage = evidence && mentionsTargetArea(evidence, area ?? { label: '', terms: [], isLocalOnly: false })
    ? findPageWithQuote(evidence, pages)
    : null;
  if (!area || !area.isLocalOnly) return { passes: true, evidencePage };
  return { passes: mentionsTargetArea(investor.location, area) || Boolean(evidencePage), evidencePage };
};

const resolveQuotePage = (investor: ParsedInvestor, pages: InvestorDiscoveryPageRow[]): InvestorDiscoveryPageRow | null => {
  const quote = squash(investor.quote);
  if (quote.length < 12) return null;
  const claimed = pages.find((page) => page.id === investor.source_page_id);
  if (claimed?.content_text && squash(claimed.content_text).includes(quote)) return claimed;
  return pages.find((page) => page.content_text && squash(page.content_text).includes(quote)) ?? null;
};

/**
 * Parses one crawled site with the cheapest model (structured output), writes the parse ledger,
 * and upserts evidence-backed candidates. Returns the number of candidates written.
 */
export const processParseSite = async (
  client: CanonicalDataClient,
  anthropic: Anthropic,
  params: { site: InvestorDiscoverySiteRow; existing: ExistingInvestorIndex; targetArea: TargetArea | null },
): Promise<number> => {
  const { site, existing, targetArea } = params;
  const pages = (await listInvestorDiscoveryPagesBySiteId(client, site.id)).filter((page) => page.content_text);
  if (pages.length === 0) return 0;

  const content = buildParseContent(site, pages);
  const requestId = randomUUID();
  await insertInvestorParseRequest(client, {
    id: requestId,
    userId: site.user_id,
    runId: site.run_id,
    siteId: site.id,
    pageIds: pages.map((page) => page.id),
    content,
  });

  let result;
  try {
    result = await generateStructured<ParseOutput>(anthropic, {
      messageType: 'investor_parse',
      systemPrompt: buildInvestorParseSystemPrompt(targetArea),
      userMessage: content,
      schema: INVESTOR_PARSE_SCHEMA as unknown as Record<string, unknown>,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Parse call failed';
    await insertInvestorParseExchange(client, {
      id: randomUUID(),
      userId: site.user_id,
      runId: site.run_id,
      requestId,
      responseId: null,
      inputTokens: 0,
      outputTokens: 0,
      totalTokens: 0,
      modelUsed: 'unknown',
      costUsd: 0,
      status: 'failed',
      errorMessage: message,
    });
    await updateInvestorParseRequest(client, requestId, { responseId: null, status: 'failed' });
    throw error;
  }

  const status = result.output ? 'completed' : 'failed';
  const responseId = randomUUID();
  await insertInvestorParseResponse(client, responseId, result.output ?? { stopReason: result.stopReason });
  await insertInvestorParseExchange(client, {
    id: randomUUID(),
    userId: site.user_id,
    runId: site.run_id,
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
  await updateInvestorParseRequest(client, requestId, { responseId, status });
  await addInvestorDiscoveryRunCost(client, site.run_id, result.costUsd);
  if (!result.output) return 0;

  const investors = result.output.investors;
  let written = 0;
  for (const investor of investors) {
    const name = investor.name.trim();
    if (!name) continue;
    const page = resolveQuotePage(investor, pages);
    if (!page) {
      console.log('⚠️ processParseSite dropped candidate without verifiable quote', { name, siteId: site.id });
      continue;
    }
    const area = checkTargetArea(investor, pages, targetArea);
    if (!area.passes) {
      console.log('⚠️ processParseSite dropped candidate outside target area', { name, location: investor.location });
      continue;
    }
    const website =
      investor.website ?? (site.site_kind === 'fund_site' && investors.length === 1 ? new URL(site.url).origin : null);
    const dedupeKey = buildDedupeKey({ name, website });
    const domain = website ? extractDomain(website) : '';
    const matchedInvestorId =
      (domain && existing.byDomain.get(domain)) ||
      existing.byName.get(normalizeInvestorName(name)) ||
      (investor.firm ? existing.byName.get(normalizeInvestorName(investor.firm)) : undefined) ||
      null;

    const candidate = await upsertInvestorCandidate(client, {
      userId: site.user_id,
      runId: site.run_id,
      name,
      dedupeKey,
      investorType: investor.investor_type,
      firm: investor.firm,
      people: investor.people,
      location: investor.location,
      stages: investor.stages,
      sectors: investor.sectors,
      checkSize: investor.check_size,
      website,
      matchedInvestorId,
    });
    await createInvestorCandidateSource(client, {
      userId: site.user_id,
      candidateId: candidate.id,
      pageId: page.id,
      parseResponseId: responseId,
      quote: investor.quote.trim(),
    });
    const evidence = investor.target_area_evidence?.trim();
    if (area.evidencePage && evidence && squash(evidence) !== squash(investor.quote)) {
      await createInvestorCandidateSource(client, {
        userId: site.user_id,
        candidateId: candidate.id,
        pageId: area.evidencePage.id,
        parseResponseId: responseId,
        quote: evidence,
      });
    }
    written += 1;
  }
  return written;
};
