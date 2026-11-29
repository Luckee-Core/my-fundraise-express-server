import type { Request, Response } from 'express';
import { getManagedCanonicalDataClient } from '../../../services/managed';
import { isUuid } from '../../../utils/validation';
import { listInvestors } from '../list';

/**
 * GET /api/data/investors
 */
export const listInvestorsHandler = async (_req: Request, res: Response): Promise<void> => {
  console.log('📥 GET /api/data/investors');
  const client = getManagedCanonicalDataClient();
  if (!client) {
    res.status(500).json({ success: false, error: 'Service unavailable' });
    return;
  }
  try {
    const data = await listInvestors(client);
    console.log('📤 GET /api/data/investors');
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('❌ listInvestorsHandler', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    });
  }
};
