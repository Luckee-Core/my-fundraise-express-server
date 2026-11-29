import type { InvestorCandidatePerson, InvestorCandidateRow } from '../../model/investor-candidate';
import type { InvestorCandidateSourceWithPage } from '../../model/investor-candidate-source';
import type { InvestorRow } from '../../model/investor';
import type {
  InvestorDiscoveryInvestorType,
  InvestorDiscoveryRunInputs,
  InvestorDiscoveryRunRow,
} from '../../model/investor-discovery-run';
import type { InvestorDiscoverySearchQueryRow } from '../../model/investor-discovery-search-query';
import type { InvestorDiscoverySearchResultRow } from '../../model/investor-discovery-search-result';
import type { InvestorDiscoverySiteRow } from '../../model/investor-discovery-site';
import type { DISCOVERY_STAGES } from './config';

export type DiscoveryStage = (typeof DISCOVERY_STAGES)[number];

export type StartDiscoveryRunInput = {
  userId: string;
  inputs: InvestorDiscoveryRunInputs;
  maxQueries: number;
  resultsPerQuery: number;
  maxPagesPerSite: number;
};

export type SerpLink = {
  rank: number;
  url: string;
  title: string | null;
  snippet: string | null;
};

/** One investor as returned by the parse model (structured output). */
export type ParsedInvestor = {
  name: string;
  investor_type: InvestorDiscoveryInvestorType;
  firm: string | null;
  people: InvestorCandidatePerson[];
  location: string | null;
  stages: string[];
  sectors: string[];
  check_size: string | null;
  website: string | null;
  source_page_id: string;
  quote: string;
  /** Verbatim quote tying the investor to the run's target area, or null. */
  target_area_evidence: string | null;
};

export type ParseOutput = { investors: ParsedInvestor[] };

export type FitLevel = 'strong' | 'partial' | 'weak' | 'unknown';

/** Fit assessment returned by the fit model (structured output). */
export type FitOutput = {
  score: number;
  stage_fit: FitLevel;
  sector_fit: FitLevel;
  check_fit: FitLevel;
  geo_fit: FitLevel;
  reasons: string[];
  red_flags: string[];
};

export type DiscoveryRunDetail = {
  run: InvestorDiscoveryRunRow;
  queries: InvestorDiscoverySearchQueryRow[];
  results: InvestorDiscoverySearchResultRow[];
  sites: InvestorDiscoverySiteRow[];
};

export type DiscoveryCandidateWithSources = InvestorCandidateRow & {
  sources: InvestorCandidateSourceWithPage[];
};

export type AcceptCandidateResult = {
  candidate: InvestorCandidateRow;
  investor: InvestorRow | null;
};
