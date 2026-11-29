import type { Request, Response } from 'express';
import { getLatestBusinessContextSnapshot } from '../../../data/business-context-snapshots';
import { requireDataClient } from '../../../utils/http/require-data-client';

/**
 * GET /api/business-context/snapshots/latest?userId= — the snapshot new threads and fit scoring use.
 */
export const getLatestSnapshotHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 GET /api/business-context/snapshots/latest');
  const client = requireDataClient(res);
  if (!client) return;
  const userId = typeof req.query.userId === 'string' ? req.query.userId.trim() : '';
  if (!userId) {
    res.status(400).json({ success: false, error: 'userId is required' });
    return;
  }
  try {
    const data = await getLatestBusinessContextSnapshot(client, userId);
    console.log('📤 GET /api/business-context/snapshots/latest', { version: data?.version ?? null });
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('❌ getLatestSnapshotHandler', error);
    res.status(500).json({ success: false, error: error instanceof Error ? error.message : 'Internal server error' });
  }
};
