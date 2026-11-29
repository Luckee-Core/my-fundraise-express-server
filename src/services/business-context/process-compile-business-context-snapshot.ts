import type { BusinessContextSnapshotRow } from '../../model/business-context-snapshot';
import { createBusinessContextSnapshot } from '../../data/business-context-snapshots';
import { listBusinessContextSectionsByUserId } from '../../data/business-context-sections/list-by-user-id';
import { listBusinessFactsByUserId } from '../../data/business-facts/list-by-user-id';
import { formatBusinessContextForPrompt } from '../../utils/business-context/load-business-context-for-prompt';
import type { CanonicalDataClient } from '../canonical-data-client/types';

/**
 * Compiles every section + fact for a user into the next markdown snapshot version (storage ADR 013).
 * Deterministic (no AI): snapshots are what threads and investor fit scoring read.
 */
export const processCompileBusinessContextSnapshot = async (
  client: CanonicalDataClient,
  input: { userId: string },
): Promise<BusinessContextSnapshotRow> => {
  const [sections, facts] = await Promise.all([
    listBusinessContextSectionsByUserId(client, input.userId),
    listBusinessFactsByUserId(client, input.userId),
  ]);

  const blocks = [...sections]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((section) => ({
      sectionKey: section.sectionKey,
      label: section.label,
      facts: facts
        .filter((fact) => fact.sectionId === section.id)
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((fact) => ({ factKey: fact.factKey, factValue: fact.factValue })),
    }))
    .filter((block) => block.facts.length > 0);

  const contentMd = formatBusinessContextForPrompt(blocks) || '# Business context\n\n(No facts recorded yet.)';
  return createBusinessContextSnapshot(client, {
    userId: input.userId,
    contentMd,
    tokenCount: Math.ceil(contentMd.length / 4),
    factIds: facts.map((fact) => fact.id),
  });
};
