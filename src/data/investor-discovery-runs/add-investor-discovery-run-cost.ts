import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Atomically adds to a run's running cost total. */
export const addInvestorDiscoveryRunCost = async (client: CanonicalDataClient, id: string, costUsd: number): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'addInvestorDiscoveryRunCost', [id, costUsd]);
