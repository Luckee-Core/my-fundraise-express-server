/**
 * In-process registry of executing discovery runs (express ADR 013). Blocks double-starts and carries
 * the cancel flag that stages check between items. A server restart clears it; orphaned runs are
 * cancelled directly in storage by `processCancelDiscoveryRun`.
 */
const activeRuns = new Map<string, { cancelRequested: boolean }>();

/** Marks a run as executing; throws when it already is. */
export const registerDiscoveryRun = (runId: string): void => {
  if (activeRuns.has(runId)) throw new Error('Run is already in progress');
  activeRuns.set(runId, { cancelRequested: false });
};

/** Removes a run from the registry when its stages finish, fail, or stop. */
export const unregisterDiscoveryRun = (runId: string): void => {
  activeRuns.delete(runId);
};

/** True while a run's stages are executing in this server process. */
export const isDiscoveryRunActive = (runId: string): boolean => activeRuns.has(runId);

/** Asks an executing run to stop at the next item boundary. Returns false when it isn't executing here. */
export const requestDiscoveryRunCancel = (runId: string): boolean => {
  const entry = activeRuns.get(runId);
  if (!entry) return false;
  entry.cancelRequested = true;
  return true;
};

/** Stages call this before each query / site / candidate and skip the item when true. */
export const isDiscoveryRunCancelRequested = (runId: string): boolean =>
  activeRuns.get(runId)?.cancelRequested ?? false;
