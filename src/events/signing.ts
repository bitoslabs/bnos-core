import { finalizeEvent, type EventTemplate } from "nostr-tools/pure";
import type { NostrEvent } from "../types/nostr.js";
import { normalizePrivateKey } from "../auth/index.js";

export type NostrExtensionSigner = {
  signEvent?: (
    event: EventTemplate & { pubkey?: string },
  ) => Promise<NostrEvent>;
};

export type SignNostrEventOptions = {
  template: EventTemplate;
  fallbackPubkey: string;
  loginMethod?: "nsec" | "extension" | "nip46" | null;
  nsec?: string | null;
  extensionSigner?: NostrExtensionSigner;
  createUnsignedFallback?: () => NostrEvent;
};

export async function signNostrEvent(
  options: SignNostrEventOptions,
): Promise<NostrEvent> {
  const {
    template,
    fallbackPubkey,
    loginMethod,
    nsec,
    extensionSigner,
    createUnsignedFallback,
  } = options;

  if (loginMethod === "nsec" && nsec) {
    const normalized = normalizePrivateKey(nsec);
    return finalizeEvent(
      template,
      hexToBytes(normalized.privateKeyHex),
    ) as NostrEvent;
  }

  if (loginMethod === "extension" && extensionSigner?.signEvent) {
    return extensionSigner.signEvent({
      ...template,
      pubkey: fallbackPubkey,
    });
  }

  if (createUnsignedFallback) return createUnsignedFallback();

  throw new Error("No Nostr signer available");
}

function hexToBytes(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = Number.parseInt(hex.slice(i, i + 2), 16);
  }
  return bytes;
}
