import type { InvestorCandidateSourceRow, CreateInvestorCandidateSourceInput } from '../../model/investor-candidate-source';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts an evidence quote for a candidate. */
export const createInvestorCandidateSource = async (client: CanonicalDataClient, input: CreateInvestorCandidateSourceInput): Promise<InvestorCandidateSourceRow> =>
  invokeCanonicalDataOperation<InvestorCandidateSourceRow>(client, 'createInvestorCandidateSource', [input]);
