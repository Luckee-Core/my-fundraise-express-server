import type { Request, Response } from 'express';
import { requireDataClient } from '../../../utils/http/require-data-client';
import { isUuid } from '../../../utils/validation';
import { processGetDiscoveryRunDetail } from '../process-get-discovery-run-detail';

/**
 * GET /api/investor-discovery/runs/:runId — run with queries, results, and sites (poll for progress).
 */
export const getRunHandler = async (req: Request, res: Response): Promise<void> => {
  const runId = typeof req.params.runId === 'string' ? req.params.runId : '';
  console.log('📥 GET /api/investor-discovery/runs/:runId', { runId });
  const client = requireDataClient(res);
  if (!client) return;
  if (!isUuid(runId)) {
    res.status(400).json({ success: false, error: 'Valid runId is required' });
    return;
  }
  try {
    const data = await processGetDiscoveryRunDetail(client, runId);
    if (!data) {
      res.status(404).json({ success: false, error: 'Run not found' });
      return;
    }
    console.log('📤 GET /api/investor-discovery/runs/:runId', { status: data.run.status });
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('❌ getRunHandler', error);
    res.status(500).json({ success: false, error: error instanceof Error ? error.message : 'Internal server error' });
  }
};
