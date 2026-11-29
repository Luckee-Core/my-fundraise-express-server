import type { InvestorAiLedgerStatus } from '../investor-parse';

/** AI fit ledger: request / response / exchange (storage ADR 014). */
export type InvestorFitRequestRow = {
  id: string;
  user_id: string;
  candidate_id: string;
  business_context_snapshot_id: string | null;
  content: string;
  response_id: string | null;
  status: InvestorAiLedgerStatus;
  created_at: string;
  updated_at: string;
};

export type InvestorFitResponseRow = {
  id: string;
  structured: unknown;
  created_at: string;
  updated_at: string;
};

export type InvestorFitExchangeRow = {
  id: string;
  user_id: string;
  candidate_id: string;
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

export type InsertInvestorFitRequestInput = {
  id: string;
  userId: string;
  candidateId: string;
  businessContextSnapshotId: string | null;
  content: string;
};

export type InsertInvestorFitExchangeInput = {
  id: string;
  userId: string;
  candidateId: string;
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

export type UpdateInvestorFitRequestInput = {
  responseId: string | null;
  status: InvestorAiLedgerStatus;
};
