import type { InvestorDiscoveryRunInputs } from '../../model/investor-discovery-run';
import type { InvestorDiscoveryQueryKind } from '../../model/investor-discovery-search-query';
import { resolveUsState } from '../geo';

export type DiscoveryQuery = {
  queryText: string;
  queryKind: InvestorDiscoveryQueryKind;
  location: string | null;
};

const wantsType = (inputs: InvestorDiscoveryRunInputs, ...types: string[]): boolean =>
  inputs.investorTypes.length === 0 || types.some((type) => inputs.investorTypes.includes(type as never));

/**
 * Builds Google queries from run inputs (deterministic, no AI).
 *
 * With a location, **every** query names the place ("Philadelphia seed investors", "best Philadelphia
 * venture capital firms 2026", "Pennsylvania angel network"), so results are local ecosystem pages and
 * local lists rather than national rankings. National "best X investors" queries only run when
 * `scope` is `local_and_national` or no location is given.
 * Lanes are interleaved before applying `maxQueries` so a small cap still covers each lane.
 */
export const buildDiscoveryQueries = (
  inputs: InvestorDiscoveryRunInputs,
  maxQueries: number,
  year: number = new Date().getFullYear(),
): DiscoveryQuery[] => {
  const sectors = inputs.sectors.map((s) => s.trim()).filter(Boolean).slice(0, 3);
  const stages = inputs.stages.map((s) => s.trim()).filter(Boolean);
  const stage = stages[0] ?? 'seed';
  const city = inputs.location?.city.trim() ?? '';
  const stateInput = inputs.location?.state.trim() ?? '';
  const stateName = resolveUsState(stateInput)?.name ?? stateInput;
  const place = city || stateName;
  const locationLabel = [city, stateInput].filter(Boolean).join(', ') || null;
  const includeNational = !place || inputs.scope === 'local_and_national';

  // Local lane: ecosystem pages, local lists, angel groups.
  const local: string[] = [];
  if (place) {
    if (wantsType(inputs, 'vc')) local.push(`${place} venture capital firms`);
    if (wantsType(inputs, 'angel', 'angel_group')) local.push(`${place} angel investors`);
    if (wantsType(inputs, 'vc')) local.push(`best ${place} venture capital firms ${year}`);
    if (wantsType(inputs, 'angel_group') && stateName) local.push(`${stateName} angel investor network`);
    if (wantsType(inputs, 'accelerator')) local.push(`${place} startup accelerator`);
    if (wantsType(inputs, 'corporate_vc')) local.push(`${place} corporate venture capital`);
    if (stateName && city && wantsType(inputs, 'vc')) local.push(`${stateName} venture capital fund early stage`);
  }

  // Local fit lane: sector + stage, still named to the place.
  const localFit: string[] = [];
  if (place) {
    for (const sector of sectors) localFit.push(`${place} ${sector} startup investors`);
    for (const s of stages.slice(0, 2)) localFit.push(`${place} ${s} investors`);
  }

  // National lane (opt-in when a location is set).
  const national: string[] = [];
  if (includeNational) {
    const sectorOrStartup = sectors.length ? sectors : ['startup'];
    for (const sector of sectorOrStartup) national.push(`best ${stage} investors ${sector} ${year}`);
    if (wantsType(inputs, 'angel')) national.push(`top angel investors ${sectorOrStartup[0]} ${year}`);
    for (const sector of sectors) national.push(`${sector} ${stage} investors`);
  }

  const extra = inputs.extraQueries.map((q) => q.trim()).filter(Boolean);

  const lanes: Array<{ kind: InvestorDiscoveryQueryKind; queries: string[]; location: string | null }> = [
    { kind: 'fit', queries: extra, location: null },
    { kind: 'local', queries: local, location: locationLabel },
    { kind: 'fit', queries: localFit, location: locationLabel },
    { kind: 'ranked_list', queries: national, location: null },
  ];

  const out: DiscoveryQuery[] = [];
  const seen = new Set<string>();
  const longest = Math.max(...lanes.map((lane) => lane.queries.length));
  for (let i = 0; i < longest && out.length < maxQueries; i++) {
    for (const lane of lanes) {
      const text = lane.queries[i];
      if (!text || out.length >= maxQueries) continue;
      const key = text.toLowerCase().replace(/\s+/g, ' ');
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ queryText: text, queryKind: lane.kind, location: lane.location });
    }
  }
  return out;
};
