import type { Request, Response } from 'express';
import { requireDataClient } from '../../../utils/http/require-data-client';
import { isUuid } from '../../../utils/validation';
import { processReviewDiscoveryCandidate } from '../process-review-discovery-candidate';

/**
 * Builds the handler for POST /api/investor-discovery/candidates/:candidateId/{accept|reject}.
 */
export const createReviewCandidateHandler =
  (decision: 'accept' | 'reject') =>
  async (req: Request, res: Response): Promise<void> => {
    const candidateId = typeof req.params.candidateId === 'string' ? req.params.candidateId : '';
    console.log(`📥 POST /api/investor-discovery/candidates/:candidateId/${decision}`, { candidateId });
    const client = requireDataClient(res);
    if (!client) return;
    if (!isUuid(candidateId)) {
      res.status(400).json({ success: false, error: 'Valid candidateId is required' });
      return;
    }
    try {
      const data = await processReviewDiscoveryCandidate(client, { candidateId, decision });
      console.log(`📤 POST /api/investor-discovery/candidates/:candidateId/${decision}`, {
        status: data.candidate.status,
      });
      res.status(200).json({ success: true, data });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Internal server error';
      const status = message === 'Candidate not found' ? 404 : message.startsWith('Candidate is already') ? 400 : 500;
      console.error('❌ reviewCandidateHandler', error);
      res.status(status).json({ success: false, error: message });
    }
  };
