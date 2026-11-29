import type { BusinessContextSnapshotRow } from '../../model/business-context-snapshot';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Fetches a snapshot by primary key. */
export const getBusinessContextSnapshotById = async (client: CanonicalDataClient, id: string): Promise<BusinessContextSnapshotRow | null> =>
  invokeCanonicalDataOperation<BusinessContextSnapshotRow | null>(client, 'getBusinessContextSnapshotById', [id]);
