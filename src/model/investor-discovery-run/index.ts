/** Investor discovery run lifecycle (storage ADR 014). */
export type InvestorDiscoveryRunStatus =
  | 'pending'
  | 'searching'
  | 'crawling'
  | 'parsing'
  | 'scoring'
  | 'completed'
  | 'failed'
  | 'cancelled';

export type InvestorDiscoveryInvestorType =
  | 'vc'
  | 'angel'
  | 'angel_group'
  | 'accelerator'
  | 'corporate_vc'
  | 'family_office'
  | 'unknown';

export type InvestorDiscoveryLocation = {
  city: string;
  state: string;
};

/**
 * `local`: every query includes the location and candidates must show a tie to the area.
 * `local_and_national`: also runs national "best investors" queries and keeps investors from anywhere.
 */
export type InvestorDiscoveryScope = 'local' | 'local_and_national';

/** What the operator asked for; drives query generation. */
export type InvestorDiscoveryRunInputs = {
  location: InvestorDiscoveryLocation | null;
  /** Missing on runs created before scopes existed: treated as `local` when a location is set. */
  scope?: InvestorDiscoveryScope;
  sectors: string[];
  stages: string[];
  investorTypes: InvestorDiscoveryInvestorType[];
  extraQueries: string[];
};

export type InvestorDiscoveryRunRow = {
  id: string;
  user_id: string;
  inputs: InvestorDiscoveryRunInputs;
  business_context_snapshot_id: string | null;
  max_queries: number;
  results_per_query: number;
  max_pages_per_site: number;
  status: InvestorDiscoveryRunStatus;
  query_count: number;
  site_count: number;
  page_count: number;
  candidate_count: number;
  cost_usd: number;
  error_message: string | null;
  started_at: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
};

export type CreateInvestorDiscoveryRunInput = {
  userId: string;
  inputs: InvestorDiscoveryRunInputs;
  businessContextSnapshotId?: string | null;
  maxQueries?: number;
  resultsPerQuery?: number;
  maxPagesPerSite?: number;
};

export type UpdateInvestorDiscoveryRunInput = {
  status?: InvestorDiscoveryRunStatus;
  businessContextSnapshotId?: string | null;
  errorMessage?: string | null;
  startedAt?: string | null;
  completedAt?: string | null;
};
