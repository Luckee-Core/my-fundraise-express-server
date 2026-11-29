import type { InvestorDiscoveryInvestorType } from '../../model/investor-discovery-run';
import { RUN_LIMITS } from './config';
import type { StartDiscoveryRunInput } from './types';

const INVESTOR_TYPES: InvestorDiscoveryInvestorType[] = [
  'vc',
  'angel',
  'angel_group',
  'accelerator',
  'corporate_vc',
  'family_office',
];

const stringList = (value: unknown, max: number): string[] =>
  Array.isArray(value)
    ? value
        .filter((v): v is string => typeof v === 'string')
        .map((v) => v.trim())
        .filter(Boolean)
        .slice(0, max)
    : [];

const clampInt = (value: unknown, limit: { default: number; min: number; max: number }): number => {
  const n = typeof value === 'number' && Number.isFinite(value) ? Math.round(value) : limit.default;
  return Math.max(limit.min, Math.min(limit.max, n));
};

/**
 * Validates POST /api/investor-discovery/runs. Returns the normalized input or an error message.
 */
export const validateStartRunBody = (
  body: unknown,
): { ok: true; value: StartDiscoveryRunInput } | { ok: false; error: string } => {
  const raw = (body ?? {}) as Record<string, unknown>;
  const userId = typeof raw.userId === 'string' ? raw.userId.trim() : '';
  if (!userId) return { ok: false, error: 'userId is required' };

  const location = raw.location as Record<string, unknown> | null | undefined;
  const city = typeof location?.city === 'string' ? location.city.trim() : '';
  const state = typeof location?.state === 'string' ? location.state.trim() : '';
  const sectors = stringList(raw.sectors, 5);
  const extraQueries = stringList(raw.extraQueries, 10);
  if (!city && !state && sectors.length === 0 && extraQueries.length === 0) {
    return { ok: false, error: 'Provide a location, at least one sector, or an extra query' };
  }

  return {
    ok: true,
    value: {
      userId,
      inputs: {
        location: city || state ? { city, state } : null,
        scope: raw.scope === 'local_and_national' ? 'local_and_national' : 'local',
        sectors,
        stages: stringList(raw.stages, 4),
        investorTypes: stringList(raw.investorTypes, INVESTOR_TYPES.length).filter(
          (t): t is InvestorDiscoveryInvestorType => INVESTOR_TYPES.includes(t as InvestorDiscoveryInvestorType),
        ),
        extraQueries,
      },
      maxQueries: clampInt(raw.maxQueries, RUN_LIMITS.maxQueries),
      resultsPerQuery: clampInt(raw.resultsPerQuery, RUN_LIMITS.resultsPerQuery),
      maxPagesPerSite: clampInt(raw.maxPagesPerSite, RUN_LIMITS.maxPagesPerSite),
    },
  };
};
