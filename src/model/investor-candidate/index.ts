import type { InvestorDiscoveryInvestorType } from '../investor-discovery-run';

/** Deduped investor found by discovery, awaiting review (storage ADR 014). */
export type InvestorCandidateStatus = 'new' | 'accepted' | 'rejected' | 'merged';

export type InvestorCandidatePerson = {
  name: string;
  title: string | null;
};

export type InvestorCandidateRow = {
  id: string;
  user_id: string;
  run_id: string;
  name: string;
  dedupe_key: string;
  investor_type: InvestorDiscoveryInvestorType;
  firm: string | null;
  people: InvestorCandidatePerson[];
  location: string | null;
  stages: string[];
  sectors: string[];
  check_size: string | null;
  website: string | null;
  mention_count: number;
  matched_investor_id: string | null;
  fit_score: number | null;
  fit_response_id: string | null;
  status: InvestorCandidateStatus;
  created_at: string;
  updated_at: string;
};

/** Insert, or merge into the existing (run_id, dedupe_key) row and bump mention_count. */
export type UpsertInvestorCandidateInput = {
  userId: string;
  runId: string;
  name: string;
  dedupeKey: string;
  investorType: InvestorDiscoveryInvestorType;
  firm?: string | null;
  people: InvestorCandidatePerson[];
  location?: string | null;
  stages: string[];
  sectors: string[];
  checkSize?: string | null;
  website?: string | null;
  matchedInvestorId?: string | null;
};

export type UpdateInvestorCandidateInput = {
  status?: InvestorCandidateStatus;
  matchedInvestorId?: string | null;
  fitScore?: number | null;
  fitResponseId?: string | null;
};
