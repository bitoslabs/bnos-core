import type { NostrEvent } from "./nostr.js";

export type BnosCanonicalSyncStatus = "local" | "pending" | "synced" | "failed";
export type BnosLegacySyncStatus = "new" | "updated" | "deleted";
export type BnosSyncStatus = BnosCanonicalSyncStatus | BnosLegacySyncStatus;

export type BnosPendingAction = "create" | "update" | "delete";

export type BnosClientId = "bdgo-os" | "bnos-space" | (string & {});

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
  encrypted?: boolean;
  client?: BnosClientId;
  schemaVersion?: number;
};

export type BnosRecordInput<TData> = Omit<
  BnosRecord<TData>,
  "id" | "createdAt" | "updatedAt" | "syncStatus"
> & {
  id?: string;
  createdAt?: number;
  updatedAt?: number;
  syncStatus?: BnosSyncStatus;
};

export type BnosTableName =
  | "products"
  | "categories"
  | "units"
  | "modifierGroups"
  | "ingredients"
  | "recipes"
  | "orders"
  | "payments"
  | "refunds"
  | "invoices"
  | "customers"
  | "loyalty"
  | "coupons"
  | "promotions"
  | "promotionUsage"
  | "memberships"
  | "membershipSubscriptions"
  | "membershipCheckIns"
  | "stockAdjustments"
  | "inventoryCounts"
  | "staff"
  | "sessions"
  | "shifts"
  | "cashEvents"
  | "auditLogs"
  | "storeSettings"
  | "storeProfiles"
  | "workspaces"
  | "branches"
  | "suppliers"
  | "branchStock"
  | "purchaseOrders"
  | "stockTransfers"
  | "accounts"
  | "journalEntries"
  | "expenses"
  | "receipts";

export type BnosCoreTableName =
  | "storeSettings"
  | "storeProfiles"
  | "workspaces"
  | "branches"
  | "staff";

export type BnosBusinessTableName = Exclude<BnosTableName, BnosCoreTableName>;

export type BnosSyncQueueEntry = {
  id?: number;
  event: NostrEvent;
  table?: BnosTableName;
  recordId?: string;
  action: BnosPendingAction;
  attempts: number;
  maxAttempts: number;
  createdAt: number;
  lastAttemptAt: number | null;
  error: string | null;
  targetRelays: string[];
  needsSigning: boolean;
};

export type BnosLegacySpaceRecord<TData = unknown> = {
  id: string;
  data?: string | TData;
  nostrEventId?: string;
  synced?: boolean;
  updatedAt?: number;
  createdAt?: number;
};

export type BnosRecordStatusPatch = {
  syncStatus: BnosSyncStatus;
  deleted?: boolean;
  updatedAt: number;
};

const OUTBOUND_SYNC_STATUSES = new Set<BnosSyncStatus>([
  "local",
  "pending",
  "new",
  "updated",
  "deleted",
  "failed",
]);

export const createEventAddressRowId = (
  table: string,
  pubkey: string,
  dTag: string,
) => `${table}:${pubkey}:${dTag}`;

export const createEventAddress = (event: Pick<NostrEvent, "kind" | "pubkey">, dTag: string) =>
  `${event.kind}:${event.pubkey}:${dTag}`;

export const isOutboundSyncStatus = (status: BnosSyncStatus) =>
  OUTBOUND_SYNC_STATUSES.has(status) && status !== "synced";

export const normalizeSyncStatus = (
  status: BnosSyncStatus | "error" | boolean | undefined,
): BnosCanonicalSyncStatus => {
  if (status === true || status === "synced") return "synced";
  if (status === false || status === "new" || status === "updated" || status === "deleted") {
    return "pending";
  }
  if (status === "error") return "failed";
  return status ?? "local";
};

export const createBnosRecord = <TData>(
  table: BnosTableName | string,
  input: BnosRecordInput<TData>,
): BnosRecord<TData> => {
  const now = Date.now();
  return {
    ...input,
    id: input.id ?? createEventAddressRowId(table, input.pubkey, input.dTag),
    createdAt: input.createdAt ?? input.raw.created_at ?? Math.floor(now / 1000),
    updatedAt: input.updatedAt ?? now,
    syncStatus: input.syncStatus ?? "pending",
  };
};
