import { Router } from 'express';
import { cancelRunHandler } from './routes/cancel-run-handler';
import { getRunHandler } from './routes/get-run-handler';
import { listCandidatesHandler } from './routes/list-candidates-handler';
import { listRunsHandler } from './routes/list-runs-handler';
import { rerunStageHandler } from './routes/rerun-stage-handler';
import { createReviewCandidateHandler } from './routes/review-candidate-handler';
import { startRunHandler } from './routes/start-run-handler';

/**
 * Investor discovery API (mount at /api/investor-discovery; storage ADR 014).
 */
export const createInvestorDiscoveryRouter = (): Router => {
  const router = Router();
  router.post('/runs', startRunHandler);
  router.get('/runs', listRunsHandler);
  router.get('/runs/:runId', getRunHandler);
  router.get('/runs/:runId/candidates', listCandidatesHandler);
  router.post('/runs/:runId/rerun', rerunStageHandler);
  router.post('/runs/:runId/cancel', cancelRunHandler);
  router.post('/candidates/:candidateId/accept', createReviewCandidateHandler('accept'));
  router.post('/candidates/:candidateId/reject', createReviewCandidateHandler('reject'));
  return router;
};
