import type { InvestorDiscoveryPageKind } from '../../model/investor-discovery-page';

const RULES: Array<{ kind: InvestorDiscoveryPageKind; pattern: RegExp; score: number }> = [
  { kind: 'team', pattern: /\b(team|people|partners?|our-team|who-we-are|leadership|founders?)\b/i, score: 10 },
  { kind: 'thesis', pattern: /\b(thesis|approach|focus|strategy|what-we-invest|invest(ment)?s?|criteria|mandate)\b/i, score: 9 },
  { kind: 'portfolio', pattern: /\b(portfolio|companies|investments)\b/i, score: 8 },
  { kind: 'about', pattern: /\b(about|firm|story|mission)\b/i, score: 7 },
  { kind: 'contact', pattern: /\b(contact|pitch|submit|apply|founders-apply)\b/i, score: 5 },
];

const SOURCE_BONUS: Record<string, number> = { nav: 3, header: 2, footer: 1, sitemap: 1, link: 0 };

/**
 * Scores a same-domain link for an investor site crawl from its path + anchor text.
 * Returns score 0 / kind 'other' for links that look irrelevant (blog posts, legal, careers).
 */
export const scoreCrawlLink = (
  url: string,
  text: string,
  via: string,
): { score: number; pageKind: InvestorDiscoveryPageKind } => {
  const parsed = new URL(url);
  if (parsed.search) return { score: 0, pageKind: 'other' };
  const path = parsed.pathname.toLowerCase();
  if (/\b(privacy|terms|legal|cookie|careers|jobs|press|login|sign-?in|cart)\b/.test(path)) {
    return { score: 0, pageKind: 'other' };
  }
  const segments = path.split('/').filter(Boolean);
  // Section pages are top-level (/team, /portfolio); two levels only when the site's own nav/header links there.
  const maxDepth = via === 'nav' || via === 'header' ? 2 : 1;
  if (segments.length === 0 || segments.length > maxDepth) return { score: 0, pageKind: 'other' };
  // Long slugs are blog posts / company pages, not section pages.
  if ((segments[segments.length - 1].match(/-/g) ?? []).length >= 3) return { score: 0, pageKind: 'other' };
  const haystack = `${path.replace(/[/_-]+/g, ' ')} ${text}`;
  for (const rule of RULES) {
    if (rule.pattern.test(haystack)) {
      return { score: rule.score + (SOURCE_BONUS[via] ?? 0), pageKind: rule.kind };
    }
  }
  return { score: 0, pageKind: 'other' };
};
