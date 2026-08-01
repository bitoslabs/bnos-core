import type { NostrEvent } from "../types/nostr.js";

export const getTagValue = (event: NostrEvent, tagName: string) =>
  event.tags.find((tag) => tag[0] === tagName)?.[1] || "";

export const getTagValues = (event: NostrEvent, tagName: string) =>
  event.tags.filter((tag) => tag[0] === tagName && tag[1]).map((tag) => tag[1]);

export const uniqueLatest = <TEvent extends NostrEvent>(events: TEvent[]) => {
  const byAddress = new Map<string, TEvent>();

  for (const event of events) {
    const dTag = getTagValue(event, "d");
    if (!dTag) continue;

    const key = `${event.kind}:${event.pubkey}:${dTag}`;
    const existing = byAddress.get(key);
    if (!existing || event.created_at > existing.created_at) {
      byAddress.set(key, event);
    }
  }

  return [...byAddress.values()];
};
