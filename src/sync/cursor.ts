import type { NostrEvent } from "../types/nostr.js";

export type SyncQueryWindow = {
  since?: number;
  until: number;
};

export type SyncWindowOptions = {
  since?: number;
  until?: number;
};

export type SyncCursorStorage = {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
};

export const getSyncCursorKey = (
  prefix: string,
  pubkey: string,
  scope: string,
) => `${prefix}:${pubkey}:${scope}`;

export const readSyncCursor = (
  storage: SyncCursorStorage | undefined,
  prefix: string,
  pubkey: string,
  scope: string,
) => {
  if (!storage) return 0;
  return Number(storage.getItem(getSyncCursorKey(prefix, pubkey, scope)) || 0);
};

export const writeSyncCursor = (
  storage: SyncCursorStorage | undefined,
  prefix: string,
  pubkey: string,
  scope: string,
  eventCreatedAt: number,
) => {
  if (!storage || !eventCreatedAt) return;
  storage.setItem(
    getSyncCursorKey(prefix, pubkey, scope),
    String(eventCreatedAt),
  );
};

export const createSyncQueryWindow = (
  params: {
    storage?: SyncCursorStorage;
    prefix: string;
    pubkey: string;
    scope: string;
    overlapSeconds?: number;
  },
  options: SyncWindowOptions = {},
): SyncQueryWindow => {
  const previousCursor =
    options.since ??
    readSyncCursor(params.storage, params.prefix, params.pubkey, params.scope);
  const since =
    previousCursor > 0
      ? Math.max(0, previousCursor - (params.overlapSeconds ?? 10))
      : undefined;

  return {
    ...(since ? { since } : {}),
    until: options.until ?? Math.floor(Date.now() / 1000),
  };
};

export const getEventsCursor = (
  events: Pick<NostrEvent, "created_at">[],
  fallbackUntil: number,
) =>
  events.reduce(
    (latest, event) => Math.max(latest, event.created_at || 0),
    fallbackUntil,
  );

export const withQueryWindow = <TFilter extends Record<string, unknown>>(
  filter: TFilter,
  options?: SyncWindowOptions,
) => ({
  ...filter,
  ...(options?.since ? { since: options.since } : {}),
  ...(options?.until ? { until: options.until } : {}),
});
