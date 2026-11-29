/** Ranked organic Google result for a discovery query (storage ADR 014). */
export type InvestorDiscoverySearchResultRow = {
  id: string;
  user_id: string;
  query_id: string;
  site_id: string | null;
  rank: number;
  url: string;
  domain: string;
  title: string | null;
  snippet: string | null;
  created_at: string;
  updated_at: string;
};

export type CreateInvestorDiscoverySearchResultInput = {
  userId: string;
  queryId: string;
  siteId: string | null;
  rank: number;
  url: string;
  domain: string;
  title: string | null;
  snippet: string | null;
};
