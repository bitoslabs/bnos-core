declare module "nostr-tools/pure" {
  export type EventTemplate = {
    kind: number;
    tags: string[][];
    content: string;
    created_at: number;
  };

  export type Event = EventTemplate & {
    pubkey: string;
    id: string;
    sig: string;
  };

  export function generateSecretKey(): Uint8Array;
  export function getPublicKey(secretKey: Uint8Array): string;
  export function finalizeEvent(
    event: EventTemplate,
    secretKey: Uint8Array,
  ): Event;
  export function verifyEvent(event: Event): boolean;
}

declare module "nostr-tools/utils" {
  export function bytesToHex(bytes: Uint8Array): string;
  export function hexToBytes(hex: string): Uint8Array;
}

declare module "nostr-tools/pool" {
  import type { Event } from "nostr-tools/core";
  import type { Filter } from "nostr-tools/filter";

  export function useWebSocketImplementation(
    websocketImplementation: unknown,
  ): void;

  export class SimplePool {
    constructor(options?: { enablePing?: boolean; enableReconnect?: boolean });
    ensureRelay(
      relayUrl: string,
      options?: { connectionTimeout?: number; abort?: AbortSignal },
    ): Promise<unknown>;
    querySync(
      relayUrls: string[],
      filter: Filter,
      options?: { maxWait?: number },
    ): Promise<Event[]>;
    publish(
      relayUrls: string[],
      event: Event,
      options?: { maxWait?: number; abort?: AbortSignal },
    ): Promise<string>[];
    subscribeMany(
      relayUrls: string[],
      filters: Filter[],
      handlers: Record<string, unknown>,
    ): unknown;
    listConnectionStatus(): unknown[];
    close(relayUrls: string[]): void;
    pruneIdleRelays(idleThresholdMs?: number): void;
    destroy(): void;
  }
}
