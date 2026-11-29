import type { Request, Response } from 'express';
import { getManagedAnthropicClient } from '../../managed';
import { requireDataClient } from '../../../utils/http/require-data-client';
import { processStartDiscoveryRun } from '../process-start-discovery-run';
import { validateStartRunBody } from '../validate-start-run-body';

/**
 * POST /api/investor-discovery/runs — create a run and start the pipeline in the background.
 */
export const startRunHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 POST /api/investor-discovery/runs');
  const client = requireDataClient(res);
  if (!client) return;
  const anthropic = getManagedAnthropicClient();
  if (!anthropic) {
    res.status(500).json({ success: false, error: 'ANTHROPIC_API_KEY is not configured' });
    return;
  }
  const parsed = validateStartRunBody(req.body);
  if (!parsed.ok) {
    res.status(400).json({ success: false, error: parsed.error });
    return;
  }
  try {
    const data = await processStartDiscoveryRun(client, anthropic, parsed.value);
    console.log('📤 POST /api/investor-discovery/runs', { runId: data.id });
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('❌ startRunHandler', error);
    res.status(500).json({ success: false, error: error instanceof Error ? error.message : 'Internal server error' });
  }
};
