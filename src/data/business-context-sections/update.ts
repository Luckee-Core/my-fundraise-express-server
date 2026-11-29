import type {
  BusinessContextSection,
  UpdateBusinessContextSectionInput,
} from '../../model/business-context-section';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Updates a business context section by id. Storage invoke: updateBusinessContextSection */
export const updateBusinessContextSection = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateBusinessContextSectionInput,
): Promise<BusinessContextSection> =>
  invokeCanonicalDataOperation<BusinessContextSection>(client, 'updateBusinessContextSection', [id, input]);
