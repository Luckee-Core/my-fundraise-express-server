/**
 * Initialize managed service clients once at server startup.
 */
import Anthropic from '@anthropic-ai/sdk';
import { initializeManagedCanonicalDataClient } from '../canonical-data-client';
import { setManagedAnthropicClient } from './clients';

/** Initializes canonical data and Anthropic clients. */
export const initManagedClients = async (): Promise<void> => {
  console.log('🚀 [initManagedClients] Initializing managed clients');

  initializeManagedCanonicalDataClient();

  const anthropicApiKey = process.env.ANTHROPIC_API_KEY?.trim();
  if (!anthropicApiKey) {
    console.error('❌ [initManagedClients] Missing ANTHROPIC_API_KEY');
    setManagedAnthropicClient(null);
  } else {
    setManagedAnthropicClient(new Anthropic({ apiKey: anthropicApiKey }));
    console.log('✅ [initManagedClients] Anthropic client initialized');
  }
};
