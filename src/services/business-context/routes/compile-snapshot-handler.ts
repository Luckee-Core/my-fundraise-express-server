import type { Request, Response } from 'express';
import { requireDataClient } from '../../../utils/http/require-data-client';
import { processCompileBusinessContextSnapshot } from '../process-compile-business-context-snapshot';

/**
 * POST /api/business-context/snapshots — compile the next snapshot from current facts.
 */
export const compileSnapshotHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 POST /api/business-context/snapshots');
  const client = requireDataClient(res);
  if (!client) return;
  const userId = typeof req.body?.userId === 'string' ? req.body.userId.trim() : '';
  if (!userId) {
    res.status(400).json({ success: false, error: 'userId is required' });
    return;
  }
  try {
    const data = await processCompileBusinessContextSnapshot(client, { userId });
    console.log('📤 POST /api/business-context/snapshots', { version: data.version });
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('❌ compileSnapshotHandler', error);
    res.status(500).json({ success: false, error: error instanceof Error ? error.message : 'Internal server error' });
  }
};
