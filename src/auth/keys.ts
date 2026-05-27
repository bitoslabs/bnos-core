import { getPublicKey } from "nostr-tools/pure";
import { nip19 } from "nostr-tools";
import { bytesToHex, hexToBytes } from "nostr-tools/utils";

export type NormalizedPrivateKey = {
  privateKeyHex: string;
  nsec: string;
  pubkey: string;
  npub: string;
};

export function normalizePrivateKey(inputKey: string): NormalizedPrivateKey {
  const trimmedKey = inputKey.trim();
  let privateKeyHex: string;

  if (trimmedKey.startsWith("nsec1")) {
    const decoded = nip19.decode(trimmedKey);
    if (decoded.type !== "nsec") {
      throw new Error("Invalid nsec private key");
    }
    privateKeyHex = bytesToHex(decoded.data as Uint8Array);
  } else {
    privateKeyHex = trimmedKey.toLowerCase().replace(/^0x/, "");
    if (!/^[0-9a-f]{64}$/.test(privateKeyHex)) {
      throw new Error("Invalid private key format");
    }
  }

  const secretKey = hexToBytes(privateKeyHex);
  const pubkey = getPublicKey(secretKey);

  return {
    privateKeyHex,
    nsec: nip19.nsecEncode(secretKey),
    pubkey,
    npub: nip19.npubEncode(pubkey),
  };
}

export function normalizeSecretKey(secretKey: Uint8Array): NormalizedPrivateKey {
  return normalizePrivateKey(bytesToHex(secretKey));
}

export function normalizePublicKey(inputKey: string): string {
  const trimmedKey = inputKey.trim().toLowerCase();

  if (trimmedKey.startsWith("npub1")) {
    const decoded = nip19.decode(trimmedKey);
    if (decoded.type !== "npub") {
      throw new Error("Invalid npub public key");
    }
    return decoded.data as string;
  }

  const publicKeyHex = trimmedKey.replace(/^0x/, "");
  if (!/^[0-9a-f]{64}$/.test(publicKeyHex)) {
    throw new Error("Invalid public key format");
  }

  return publicKeyHex;
}

export function publicKeyToNpub(pubkey: string): string {
  return nip19.npubEncode(normalizePublicKey(pubkey));
}
