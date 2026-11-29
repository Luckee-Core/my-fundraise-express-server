/** Compiled, versioned business context document (storage ADR 013). */
export type BusinessContextSnapshotRow = {
  id: string;
  user_id: string;
  version: number;
  content_md: string;
  token_count: number | null;
  fact_ids: string[];
  created_at: string;
  updated_at: string;
};

export type CreateBusinessContextSnapshotInput = {
  userId: string;
  contentMd: string;
  tokenCount?: number | null;
  factIds: string[];
};
