import type { Request, Response } from 'express';
import { requireDataClient } from '../../../utils/http/require-data-client';
import { processListDiscoveryRuns } from '../process-list-discovery-runs';

/**
 * GET /api/investor-discovery/runs?userId= — list runs, newest first.
 */
export const listRunsHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 GET /api/investor-discovery/runs');
  const client = requireDataClient(res);
  if (!client) return;
  const userId = typeof req.query.userId === 'string' ? req.query.userId.trim() : '';
  if (!userId) {
    res.status(400).json({ success: false, error: 'userId is required' });
    return;
  }
  try {
    const data = await processListDiscoveryRuns(client, userId);
    console.log('📤 GET /api/investor-discovery/runs', { count: data.length });
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('❌ listRunsHandler', error);
    res.status(500).json({ success: false, error: error instanceof Error ? error.message : 'Internal server error' });
  }
};
