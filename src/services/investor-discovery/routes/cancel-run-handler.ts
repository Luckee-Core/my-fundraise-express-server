import type { Request, Response } from 'express';
import { requireDataClient } from '../../../utils/http/require-data-client';
import { isUuid } from '../../../utils/validation';
import { processCancelDiscoveryRun } from '../process-cancel-discovery-run';

/**
 * POST /api/investor-discovery/runs/:runId/cancel — stop a running (or orphaned) run.
 */
export const cancelRunHandler = async (req: Request, res: Response): Promise<void> => {
  const runId = typeof req.params.runId === 'string' ? req.params.runId : '';
  console.log('📥 POST /api/investor-discovery/runs/:runId/cancel', { runId });
  const client = requireDataClient(res);
  if (!client) return;
  if (!isUuid(runId)) {
    res.status(400).json({ success: false, error: 'Valid runId is required' });
    return;
  }
  try {
    const data = await processCancelDiscoveryRun(client, runId);
    console.log('📤 POST /api/investor-discovery/runs/:runId/cancel', { status: data.status });
    res.status(200).json({ success: true, data });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    console.error('❌ cancelRunHandler', error);
    res.status(message === 'Run not found' ? 404 : 500).json({ success: false, error: message });
  }
};
