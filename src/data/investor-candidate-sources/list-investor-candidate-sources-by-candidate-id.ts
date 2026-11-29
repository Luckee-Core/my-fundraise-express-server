import type { InvestorCandidateSourceWithPage } from '../../model/investor-candidate-source';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists one candidate's evidence, joined with page URL/title. */
export const listInvestorCandidateSourcesByCandidateId = async (client: CanonicalDataClient, candidateId: string): Promise<InvestorCandidateSourceWithPage[]> =>
  invokeCanonicalDataOperation<InvestorCandidateSourceWithPage[]>(client, 'listInvestorCandidateSourcesByCandidateId', [candidateId]);
