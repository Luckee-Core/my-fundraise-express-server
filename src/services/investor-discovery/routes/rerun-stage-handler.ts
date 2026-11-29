import type { Request, Response } from 'express';
import { getManagedAnthropicClient } from '../../managed';
import { requireDataClient } from '../../../utils/http/require-data-client';
import { isUuid } from '../../../utils/validation';
import { processRerunDiscoveryStage } from '../process-rerun-discovery-stage';

const RERUNNABLE = ['crawl', 'parse', 'fit'] as const;

/**
 * POST /api/investor-discovery/runs/:runId/rerun — body `{ stage: 'crawl' | 'parse' | 'fit' }`.
 */
export const rerunStageHandler = async (req: Request, res: Response): Promise<void> => {
  const runId = typeof req.params.runId === 'string' ? req.params.runId : '';
  console.log('📥 POST /api/investor-discovery/runs/:runId/rerun', { runId });
  const client = requireDataClient(res);
  if (!client) return;
  const anthropic = getManagedAnthropicClient();
  if (!anthropic) {
    res.status(500).json({ success: false, error: 'ANTHROPIC_API_KEY is not configured' });
    return;
  }
  const stage = req.body?.stage;
  if (!isUuid(runId) || !RERUNNABLE.includes(stage)) {
    res.status(400).json({ success: false, error: 'Valid runId and stage (crawl | parse | fit) are required' });
    return;
  }
  try {
    const data = await processRerunDiscoveryStage(client, anthropic, { runId, stage });
    console.log('📤 POST /api/investor-discovery/runs/:runId/rerun', { stage });
    res.status(200).json({ success: true, data });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    const status = message === 'Run not found' ? 404 : message === 'Run is already in progress' ? 400 : 500;
    console.error('❌ rerunStageHandler', error);
    res.status(status).json({ success: false, error: message });
  }
};
