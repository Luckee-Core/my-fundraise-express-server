import type { BusinessContextSnapshotRow, CreateBusinessContextSnapshotInput } from '../../model/business-context-snapshot';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts the next snapshot version for a user. */
export const createBusinessContextSnapshot = async (client: CanonicalDataClient, input: CreateBusinessContextSnapshotInput): Promise<BusinessContextSnapshotRow> =>
  invokeCanonicalDataOperation<BusinessContextSnapshotRow>(client, 'createBusinessContextSnapshot', [input]);
