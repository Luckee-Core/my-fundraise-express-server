/** Evidence quote linking a candidate to a crawled page (storage ADR 014). */
export type InvestorCandidateSourceRow = {
  id: string;
  user_id: string;
  candidate_id: string;
  page_id: string | null;
  parse_response_id: string | null;
  quote: string;
  created_at: string;
  updated_at: string;
};

/** Source row joined with its page for display. */
export type InvestorCandidateSourceWithPage = InvestorCandidateSourceRow & {
  page_url: string | null;
  page_title: string | null;
};

export type CreateInvestorCandidateSourceInput = {
  userId: string;
  candidateId: string;
  pageId?: string | null;
  parseResponseId?: string | null;
  quote: string;
};
