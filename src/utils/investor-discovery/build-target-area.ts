import type { InvestorDiscoveryRunInputs } from '../../model/investor-discovery-run';
import { resolveUsState } from '../geo';

/** Metro nicknames that should count as the city. Extend as new cities are searched. */
const CITY_ALIASES: Record<string, string[]> = {
  philadelphia: [
    'philly',
    'greater philadelphia',
    'delaware valley',
    'bala cynwyd',
    'radnor',
    'conshohocken',
    'king of prussia',
    'wayne',
    'ardmore',
    'malvern',
    'berwyn',
    'plymouth meeting',
    'blue bell',
    'fort washington',
    'horsham',
    'doylestown',
    'newtown square',
    'camden',
    'cherry hill',
    'wilmington',
  ],
  'new york': ['nyc', 'new york city', 'manhattan', 'brooklyn'],
  'san francisco': ['bay area', 'sf', 'silicon valley'],
  'los angeles': ['la', 'southern california'],
  washington: ['dc', 'd.c.', 'dmv'],
  boston: ['greater boston'],
  pittsburgh: ['western pennsylvania', 'western pa'],
};

export type TargetArea = {
  /** "Philadelphia, PA" — shown to the parse model. */
  label: string;
  /** Lowercase phrases (city, aliases, state name, state abbreviation) that place something in the area. */
  terms: string[];
  /** True when the run should keep only investors tied to this area. */
  isLocalOnly: boolean;
};

const escapeRegex = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Builds the run's target area, or null for a location-less (national) run. */
export const buildTargetArea = (inputs: InvestorDiscoveryRunInputs): TargetArea | null => {
  const city = inputs.location?.city.trim() ?? '';
  const stateInput = inputs.location?.state.trim() ?? '';
  if (!city && !stateInput) return null;
  const state = resolveUsState(stateInput);
  const terms = new Set<string>();
  if (city) {
    terms.add(city.toLowerCase());
    for (const alias of CITY_ALIASES[city.toLowerCase()] ?? []) terms.add(alias);
  }
  if (state) {
    terms.add(state.name.toLowerCase());
    terms.add(state.abbr.toLowerCase());
  } else if (stateInput) {
    terms.add(stateInput.toLowerCase());
  }
  return {
    label: [city, state?.abbr ?? stateInput].filter(Boolean).join(', '),
    terms: [...terms],
    isLocalOnly: (inputs.scope ?? 'local') === 'local',
  };
};

/**
 * True when free text (a location field or quote) mentions the target area. Two-letter state
 * abbreviations only match as a standalone uppercase-insensitive word after a comma or space ("Wayne, PA"),
 * so "pa" inside other words never matches.
 */
export const mentionsTargetArea = (text: string | null | undefined, area: TargetArea): boolean => {
  if (!text) return false;
  const haystack = text.toLowerCase();
  return area.terms.some((term) => {
    if (term.length <= 2) return new RegExp(`(^|[,\\s(])${escapeRegex(term)}($|[\\s,.)])`).test(haystack);
    return new RegExp(`\\b${escapeRegex(term)}\\b`).test(haystack);
  });
};
