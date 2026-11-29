import { createInvestor } from '../../data/investors';
import { getInvestorCandidateById, updateInvestorCandidate } from '../../data/investor-candidates';
import { listInvestorCandidateSourcesByCandidateId } from '../../data/investor-candidate-sources';
import type { CanonicalDataClient } from '../canonical-data-client/types';
import type { AcceptCandidateResult } from './types';

const joinOrNull = (values: string[]): string | null => (values.length ? values.join(', ') : null);

/**
 * Accept → creates an `investors` row from the candidate (evidence quotes go into firm_information)
 * and marks it `accepted`. A candidate already matched to an existing investor is marked `merged`
 * instead of creating a duplicate. Reject → marks it `rejected`.
 */
export const processReviewDiscoveryCandidate = async (
  client: CanonicalDataClient,
  params: { candidateId: string; decision: 'accept' | 'reject' },
): Promise<AcceptCandidateResult> => {
  const candidate = await getInvestorCandidateById(client, params.candidateId);
  if (!candidate) throw new Error('Candidate not found');
  if (candidate.status !== 'new') throw new Error(`Candidate is already ${candidate.status}`);

  if (params.decision === 'reject') {
    const updated = await updateInvestorCandidate(client, candidate.id, { status: 'rejected' });
    return { candidate: updated ?? candidate, investor: null };
  }

  if (candidate.matched_investor_id) {
    const updated = await updateInvestorCandidate(client, candidate.id, { status: 'merged' });
    return { candidate: updated ?? candidate, investor: null };
  }

  const sources = await listInvestorCandidateSourcesByCandidateId(client, candidate.id);
  const people = candidate.people.map((p) => (p.title ? `${p.name} (${p.title})` : p.name));
  const firmInformation = [
    people.length ? `People: ${people.join(', ')}` : null,
    'Found via investor discovery:',
    ...sources.slice(0, 5).map((s) => `- "${s.quote}"${s.page_url ? ` — ${s.page_url}` : ''}`),
  ]
    .filter(Boolean)
    .join('\n');

  const investor = await createInvestor(client, {
    name: candidate.name,
    firm: candidate.firm,
    website: candidate.website,
    investmentSectors: joinOrNull(candidate.sectors),
    stageFocus: joinOrNull(candidate.stages),
    typicalCheckSize: candidate.check_size,
    officeAddress: candidate.location,
    firmInformation,
  });
  const updated = await updateInvestorCandidate(client, candidate.id, {
    status: 'accepted',
    matchedInvestorId: investor.id,
  });
  return { candidate: updated ?? candidate, investor };
};
