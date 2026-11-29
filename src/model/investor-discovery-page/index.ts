/** A page the crawler read (storage ADR 014). */
export type InvestorDiscoveryPageKind =
  | 'home'
  | 'team'
  | 'portfolio'
  | 'about'
  | 'thesis'
  | 'contact'
  | 'article'
  | 'other';

export type InvestorDiscoveryPageDiscoveredVia = 'serp' | 'sitemap' | 'nav' | 'header' | 'footer' | 'link';

export type InvestorDiscoveryPageRow = {
  id: string;
  user_id: string;
  site_id: string;
  url: string;
  page_kind: InvestorDiscoveryPageKind;
  discovered_via: InvestorDiscoveryPageDiscoveredVia;
  http_status: number | null;
  title: string | null;
  published_at: string | null;
  content_text: string | null;
  content_hash: string | null;
  fetched_at: string | null;
  error_message: string | null;
  created_at: string;
  updated_at: string;
};

export type UpsertInvestorDiscoveryPageInput = {
  userId: string;
  siteId: string;
  url: string;
  pageKind: InvestorDiscoveryPageKind;
  discoveredVia: InvestorDiscoveryPageDiscoveredVia;
  httpStatus?: number | null;
  title?: string | null;
  publishedAt?: string | null;
  contentText?: string | null;
  contentHash?: string | null;
  fetchedAt?: string | null;
  errorMessage?: string | null;
};
