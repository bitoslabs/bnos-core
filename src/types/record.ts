import type { NostrEvent } from "./nostr";

export type BnosSyncStatus = "local" | "pending" | "synced" | "failed";

export type BnosRecord<TData> = {
  id: string;
  kind: number;
  pubkey: string;
  dTag: string;
  companyId?: string;
  branchId?: string;
  data: TData;
  raw: NostrEvent;
  syncStatus: BnosSyncStatus;
  createdAt: number;
  updatedAt: number;
  deleted?: boolean;
};
