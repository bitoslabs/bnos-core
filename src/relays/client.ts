import { SimplePool } from "nostr-tools/pool";
import type { Event as NostrToolsEvent } from "nostr-tools/core";
import type { Filter } from "nostr-tools/filter";
import type { NostrEvent } from "../types/nostr.js";

const DEFAULT_CONNECT_TIMEOUT_MS = 2500;
const DEFAULT_QUERY_WAIT_MS = 4500;
const DEFAULT_PUBLISH_WAIT_MS = 3500;
const CONNECTION_FAILURE_PREFIX = "connection failure:";

let pool: SimplePool | null = null;
const connectionPromises = new Map<string, Promise<void>>();

const isBrowser = () => typeof window !== "undefined";
const isBrowserOffline = () => isBrowser() && navigator.onLine === false;

const getPool = () => {
  if (!isBrowser()) {
    throw new Error("Nostr relay pool is only available in the browser");
  }

  if (!pool) {
    pool = new SimplePool({
      enablePing: true,
      enableReconnect: true,
    });
  }

  return pool;
};

export const normalizeRelayUrls = (relayUrls: string[]) => [
  ...new Set(
    relayUrls
      .map((url) => url.trim())
      .filter((url) => /^wss?:\/\/.+/.test(url)),
  ),
];

export const ensureRelayConnected = async (
  relayUrl: string,
  options: { timeoutMs?: number; abort?: AbortSignal } = {},
) => {
  const [url] = normalizeRelayUrls([relayUrl]);
  if (!url) throw new Error("Invalid relay URL");
  if (!isBrowser()) throw new Error("Nostr relay connection requires a browser");
  if (isBrowserOffline()) throw new Error("Device offline");

  const startedAt =
    typeof performance !== "undefined" ? performance.now() : Date.now();
  let pending = connectionPromises.get(url);

  if (!pending) {
    pending = getPool()
      .ensureRelay(url, {
        connectionTimeout: options.timeoutMs ?? DEFAULT_CONNECT_TIMEOUT_MS,
        abort: options.abort,
      })
      .then(() => undefined)
      .finally(() => {
        connectionPromises.delete(url);
      });
    connectionPromises.set(url, pending);
  }

  await pending;

  const endedAt =
    typeof performance !== "undefined" ? performance.now() : Date.now();
  return Math.round(endedAt - startedAt);
};

export const preconnectRelays = async (
  relayUrls: string[],
  options: { timeoutMs?: number; abort?: AbortSignal } = {},
) => {
  if (!isBrowser() || isBrowserOffline()) return { connected: 0, failed: 0 };

  const results = await Promise.allSettled(
    normalizeRelayUrls(relayUrls).map((url) =>
      ensureRelayConnected(url, options),
    ),
  );

  return {
    connected: results.filter((result) => result.status === "fulfilled")
      .length,
    failed: results.filter((result) => result.status === "rejected").length,
  };
};

const getReadyRelays = async (
  relayUrls: string[],
  options: { timeoutMs?: number; abort?: AbortSignal } = {},
) => {
  if (!isBrowser() || isBrowserOffline()) return [];

  const relays = normalizeRelayUrls(relayUrls);
  if (!relays.length) return [];

  const results = await Promise.allSettled(
    relays.map(async (url) => {
      await ensureRelayConnected(url, options);
      return url;
    }),
  );

  return results
    .filter(
      (result): result is PromiseFulfilledResult<string> =>
        result.status === "fulfilled",
    )
    .map((result) => result.value);
};

export const queryRelays = async <T extends NostrEvent = NostrEvent>(
  relayUrls: string[],
  filter: Filter | Record<string, unknown>,
  options: { maxWaitMs?: number } = {},
) => {
  const relays = await getReadyRelays(relayUrls);
  if (!relays.length) return [] as T[];

  try {
    return (await getPool().querySync(relays, filter as Filter, {
      maxWait: options.maxWaitMs ?? DEFAULT_QUERY_WAIT_MS,
    })) as T[];
  } catch {
    return [] as T[];
  }
};

export const publishToRelays = async (
  event: NostrEvent,
  relayUrls: string[],
  options: { maxWaitMs?: number; abort?: AbortSignal } = {},
) => {
  if (!event.sig || !isBrowser() || isBrowserOffline()) {
    return false;
  }

  const relays = await getReadyRelays(relayUrls, {
    abort: options.abort,
  });
  if (!relays.length) {
    return false;
  }

  const results: PromiseSettledResult<string>[] = await Promise.allSettled(
    getPool().publish(relays, event as NostrToolsEvent, {
      maxWait: options.maxWaitMs ?? DEFAULT_PUBLISH_WAIT_MS,
      abort: options.abort,
    }),
  );

  return results.some(
    (result) =>
      result.status === "fulfilled" &&
      !result.value.startsWith(CONNECTION_FAILURE_PREFIX),
  );
};

export const getRelayConnectionStatus = () =>
  isBrowser() ? getPool().listConnectionStatus() : [];

export const closeRelays = (relayUrls: string[]) => {
  if (!isBrowser()) return;
  const relays = normalizeRelayUrls(relayUrls);
  if (relays.length) getPool().close(relays);
};

export const pruneIdleRelays = (idleThresholdMs?: number) =>
  isBrowser() ? getPool().pruneIdleRelays(idleThresholdMs) : undefined;

export const destroyRelayPool = () => {
  if (!pool) return;
  pool.destroy();
  pool = null;
  connectionPromises.clear();
};
