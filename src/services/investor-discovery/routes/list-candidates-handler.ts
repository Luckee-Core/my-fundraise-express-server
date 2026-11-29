import type { Request, Response } from 'express';
import { requireDataClient } from '../../../utils/http/require-data-client';
import { isUuid } from '../../../utils/validation';
import { processListDiscoveryCandidates } from '../process-list-discovery-candidates';

/**
 * GET /api/investor-discovery/runs/:runId/candidates — candidates with evidence, best fit first.
 */
export const listCandidatesHandler = async (req: Request, res: Response): Promise<void> => {
  const runId = typeof req.params.runId === 'string' ? req.params.runId : '';
  console.log('📥 GET /api/investor-discovery/runs/:runId/candidates', { runId });
  const client = requireDataClient(res);
  if (!client) return;
  if (!isUuid(runId)) {
    res.status(400).json({ success: false, error: 'Valid runId is required' });
    return;
  }
  try {
    const data = await processListDiscoveryCandidates(client, runId);
    console.log('📤 GET /api/investor-discovery/runs/:runId/candidates', { count: data.length });
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('❌ listCandidatesHandler', error);
    res.status(500).json({ success: false, error: error instanceof Error ? error.message : 'Internal server error' });
  }
};
