import type { Request, Response } from 'express';
import { getManagedCanonicalDataClient } from '../../../services/managed';
import { isUuid } from '../../../utils/validation';
import { deleteBusinessFact } from '../delete';

/** DELETE /api/data/business-facts/:id */
export const deleteBusinessFactHandler = async (req: Request, res: Response): Promise<void> => {
  const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
  console.log(`📥 DELETE /api/data/business-facts/${id}`);
  if (!id || !isUuid(id)) {
    res.status(400).json({ success: false, error: 'Valid fact id is required' });
    return;
  }
  const client = getManagedCanonicalDataClient();
  if (!client) {
    res.status(500).json({ success: false, error: 'Service unavailable' });
    return;
  }
  try {
    await deleteBusinessFact(client, id);
    console.log(`📤 DELETE /api/data/business-facts/${id}`);
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('❌ deleteBusinessFactHandler', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    });
  }
};
