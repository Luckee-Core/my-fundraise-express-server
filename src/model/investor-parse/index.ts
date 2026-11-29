/** AI parse ledger: request / response / exchange (storage ADR 014). */
export type InvestorAiLedgerStatus = 'pending' | 'completed' | 'failed';

export type InvestorParseRequestRow = {
  id: string;
  user_id: string;
  run_id: string;
  site_id: string;
  page_ids: string[];
  content: string;
  response_id: string | null;
  status: InvestorAiLedgerStatus;
  created_at: string;
  updated_at: string;
};

export type InvestorParseResponseRow = {
  id: string;
  structured: unknown;
  created_at: string;
  updated_at: string;
};

export type InvestorParseExchangeRow = {
  id: string;
  user_id: string;
  run_id: string;
  request_id: string;
  response_id: string | null;
  input_tokens: number | null;
  output_tokens: number | null;
  total_tokens: number | null;
  model_used: string | null;
  cost_usd: number | null;
  status: InvestorAiLedgerStatus;
  error_message: string | null;
  created_at: string;
  updated_at: string;
};

export type InsertInvestorParseRequestInput = {
  id: string;
  userId: string;
  runId: string;
  siteId: string;
  pageIds: string[];
  content: string;
};

export type InsertInvestorParseExchangeInput = {
  id: string;
  userId: string;
  runId: string;
  requestId: string;
  responseId: string | null;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  modelUsed: string;
  costUsd: number;
  status: InvestorAiLedgerStatus;
  errorMessage?: string | null;
};

export type UpdateInvestorParseRequestInput = {
  responseId: string | null;
  status: InvestorAiLedgerStatus;
};
