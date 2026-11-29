import type { InvestorDiscoveryRunRow, CreateInvestorDiscoveryRunInput } from '../../model/investor-discovery-run';
import { invokeCanonicalDataOperation } from '../../services/canonical-data-client/invoke-canonical-data-operation';
import type { CanonicalDataClient } from '../../services/canonical-data-client/types';

/** Inserts a pending discovery run. */
export const createInvestorDiscoveryRun = async (client: CanonicalDataClient, input: CreateInvestorDiscoveryRunInput): Promise<InvestorDiscoveryRunRow> =>
  invokeCanonicalDataOperation<InvestorDiscoveryRunRow>(client, 'createInvestorDiscoveryRun', [input]);
