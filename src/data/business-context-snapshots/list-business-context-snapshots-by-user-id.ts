import type { BusinessContextSnapshotRow } from '../../model/business-context-snapshot';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Lists a user's snapshots, newest version first. */
export const listBusinessContextSnapshotsByUserId = async (client: CanonicalDataClient, userId: string): Promise<BusinessContextSnapshotRow[]> =>
  invokeCanonicalDataOperation<BusinessContextSnapshotRow[]>(client, 'listBusinessContextSnapshotsByUserId', [userId]);
