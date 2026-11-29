import type { BusinessContextSnapshotRow } from '../../model/business-context-snapshot';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Fetches the highest-version snapshot for a user. */
export const getLatestBusinessContextSnapshot = async (client: CanonicalDataClient, userId: string): Promise<BusinessContextSnapshotRow | null> =>
  invokeCanonicalDataOperation<BusinessContextSnapshotRow | null>(client, 'getLatestBusinessContextSnapshot', [userId]);
