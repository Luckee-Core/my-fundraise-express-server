/** One Google search sent to Apify (storage ADR 014). */
export type InvestorDiscoveryQueryKind = 'ranked_list' | 'local' | 'fit';

export type InvestorDiscoverySearchQueryStatus = 'pending' | 'running' | 'completed' | 'failed';

export type InvestorDiscoverySearchQueryRow = {
  id: string;
  user_id: string;
  run_id: string;
  query_text: string;
  query_kind: InvestorDiscoveryQueryKind;
  location: string | null;
  apify_actor: string;
  apify_run_id: string | null;
  status: InvestorDiscoverySearchQueryStatus;
  result_count: number;
  /** Omitted (null) in list queries to keep payloads small. */
  raw_response: unknown | null;
  cost_usd: number | null;
  error_message: string | null;
  requested_at: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
};

export type CreateInvestorDiscoverySearchQueryInput = {
  userId: string;
  runId: string;
  queryText: string;
  queryKind: InvestorDiscoveryQueryKind;
  location?: string | null;
};

export type UpdateInvestorDiscoverySearchQueryInput = {
  status?: InvestorDiscoverySearchQueryStatus;
  apifyRunId?: string | null;
  resultCount?: number;
  rawResponse?: unknown | null;
  costUsd?: number | null;
  errorMessage?: string | null;
  requestedAt?: string | null;
  completedAt?: string | null;
};
