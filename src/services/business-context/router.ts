import { Router } from 'express';
import { seedDeckEHandler } from './routes/seed-deck-e-handler';
import { compileSnapshotHandler } from './routes/compile-snapshot-handler';
import { getLatestSnapshotHandler } from './routes/get-latest-snapshot-handler';

/** Creates the business context service router (mount at /api/business-context). */
export const createBusinessContextRouter = (): Router => {
  const router = Router();
  router.post('/seed-deck-e', seedDeckEHandler);
  router.post('/snapshots', compileSnapshotHandler);
  router.get('/snapshots/latest', getLatestSnapshotHandler);
  return router;
};
