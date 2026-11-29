import type { Request, Response } from 'express';
import { getManagedCanonicalDataClient } from '../../../services/managed';
import { isUuid } from '../../../utils/validation';
import { getPitchDeckById } from '../get-by-id';

/** GET /api/data/pitch-decks/:id */
export const getPitchDeckHandler = async (req: Request, res: Response): Promise<void> => {
  const id = typeof req.params.id === 'string' ? req.params.id : '';
  console.log('📥 GET /api/data/pitch-decks/:id', { id });
  if (!id || !isUuid(id)) {
    res.status(400).json({ success: false, error: 'Valid pitch deck id is required' });
    return;
  }
  const client = getManagedCanonicalDataClient();
  if (!client) {
    res.status(500).json({ success: false, error: 'Service unavailable' });
    return;
  }
  try {
    const data = await getPitchDeckById(client, id);
    if (!data) {
      res.status(404).json({ success: false, error: 'Pitch deck not found' });
      return;
    }
    console.log('📤 GET /api/data/pitch-decks/:id');
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('❌ getPitchDeckHandler', error);
    res.status(500).json({ success: false, error: error instanceof Error ? error.message : 'Internal server error' });
  }
};
