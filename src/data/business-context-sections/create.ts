import type {
  BusinessContextSection,
  CreateBusinessContextSectionInput,
} from '../../model/business-context-section';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a business context section. Storage invoke: createBusinessContextSection */
export const createBusinessContextSection = async (
  client: CanonicalDataClient,
  input: CreateBusinessContextSectionInput,
): Promise<BusinessContextSection> =>
  invokeCanonicalDataOperation<BusinessContextSection>(client, 'createBusinessContextSection', [input]);
