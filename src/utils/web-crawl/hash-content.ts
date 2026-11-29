import { createHash } from 'node:crypto';

/** SHA-256 hex digest of page text, used to skip re-parsing unchanged pages. */
export const hashContent = (text: string): string => createHash('sha256').update(text).digest('hex');
