/**
 * Managed service client accessors.
 */
import Anthropic from '@anthropic-ai/sdk';

let managedAnthropicClient: Anthropic | null = null;

/** Returns the managed Anthropic client, or null if unavailable. */
export const getManagedAnthropicClient = (): Anthropic | null => managedAnthropicClient;

/** @internal Set by init-managed-clients at startup. */
export const setManagedAnthropicClient = (client: Anthropic | null): void => {
  managedAnthropicClient = client;
};
