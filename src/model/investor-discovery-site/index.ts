/** Deduped link to crawl within a run (storage ADR 014). */
export type InvestorDiscoverySiteKind = 'fund_site' | 'article' | 'directory' | 'unknown';

export type InvestorDiscoverySiteStatus = 'pending' | 'crawling' | 'done' | 'failed' | 'skipped';

export type InvestorDiscoverySiteRow = {
  id: string;
  user_id: string;
  run_id: string;
  url: string;
  domain: string;
  mention_count: number;
  site_kind: InvestorDiscoverySiteKind;
  robots_allowed: boolean | null;
  status: InvestorDiscoverySiteStatus;
  skip_reason: string | null;
  error_message: string | null;
  created_at: string;
  updated_at: string;
};

export type UpsertInvestorDiscoverySiteInput = {
  userId: string;
  runId: string;
  url: string;
  domain: string;
  siteKind?: InvestorDiscoverySiteKind;
};

export type UpdateInvestorDiscoverySiteInput = {
  status?: InvestorDiscoverySiteStatus;
  siteKind?: InvestorDiscoverySiteKind;
  robotsAllowed?: boolean | null;
  skipReason?: string | null;
  errorMessage?: string | null;
};
