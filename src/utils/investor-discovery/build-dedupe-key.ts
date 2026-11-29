import { extractDomain } from '../web-crawl/extract-domain';

const NAME_NOISE = /\b(the|llc|lp|inc|ltd|fund|funds|capital|ventures?|partners|management|group|vc)\b/g;

/** Lowercases, strips punctuation and common fund suffixes ("Capital", "Ventures", "LLC"). */
export const normalizeInvestorName = (name: string): string =>
  name
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(NAME_NOISE, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Dedupe key for a discovered investor: the website domain when known (strongest signal),
 * otherwise the normalized name prefixed with `name:`.
 */
export const buildDedupeKey = (input: { name: string; website: string | null }): string => {
  const domain = input.website ? extractDomain(input.website) : '';
  if (domain) return domain;
  return `name:${normalizeInvestorName(input.name) || input.name.toLowerCase().trim()}`;
};
