import {
  normalizePrivateKey,
  normalizePublicKey,
  publicKeyToNpub,
  type NormalizedPrivateKey,
} from "./keys.js";

export const BNOS_AUTH_STORAGE_KEYS = {
  PUBKEY: "nostr_pubkey",
  PRIVKEY: "nostr_privkey",
  LOGIN_METHOD: "nostr_login_method",
  LEGACY_BNOS_SPACE_USER: "nostrUser",
} as const;

export type BnosLoginMethod = "nsec" | "extension" | "nip46";

export type StorageLike = {
  getItem: (key: string) => string | null;
};

export type BnosAuthSnapshot = {
  pubkey: string;
  npub: string;
  loginMethod: BnosLoginMethod;
  privateKeyHex?: string;
  nsec?: string;
};

type LegacyBnosSpaceUser = {
  pubkey?: string;
  publicKey?: string;
  npub?: string;
  privateKey?: string;
  privkey?: string;
  nsec?: string;
};

export function createAuthSnapshotFromPrivateKey(
  inputKey: string,
): BnosAuthSnapshot {
  const normalized = normalizePrivateKey(inputKey);
  return privateKeyToSnapshot(normalized);
}

export function readCanonicalAuthSnapshot(
  storage: StorageLike,
): BnosAuthSnapshot | null {
  const pubkeyRaw = storage.getItem(BNOS_AUTH_STORAGE_KEYS.PUBKEY);
  const privkeyRaw = storage.getItem(BNOS_AUTH_STORAGE_KEYS.PRIVKEY);
  const methodRaw = storage.getItem(BNOS_AUTH_STORAGE_KEYS.LOGIN_METHOD);
  const loginMethod =
    methodRaw === "nsec" || methodRaw === "extension" || methodRaw === "nip46"
      ? methodRaw
      : null;

  if (privkeyRaw) {
    try {
      return createAuthSnapshotFromPrivateKey(privkeyRaw);
    } catch {
      // Fall through to public key only.
    }
  }

  if (!pubkeyRaw || !loginMethod) return null;

  const pubkey = normalizePublicKey(pubkeyRaw);
  return {
    pubkey,
    npub: publicKeyToNpub(pubkey),
    loginMethod,
  };
}

export function readLegacyBnosSpaceAuthSnapshot(
  storage: StorageLike,
): BnosAuthSnapshot | null {
  const raw = storage.getItem(BNOS_AUTH_STORAGE_KEYS.LEGACY_BNOS_SPACE_USER);
  if (!raw) return null;

  let parsed: LegacyBnosSpaceUser;
  try {
    parsed = JSON.parse(raw) as LegacyBnosSpaceUser;
  } catch {
    return null;
  }

  const privateKey = parsed.privateKey || parsed.privkey || parsed.nsec;
  if (privateKey) {
    try {
      return createAuthSnapshotFromPrivateKey(privateKey);
    } catch {
      // Fall through to public key only.
    }
  }

  const publicKey = parsed.pubkey || parsed.publicKey || parsed.npub;
  if (!publicKey) return null;

  const pubkey = normalizePublicKey(publicKey);
  return {
    pubkey,
    npub: publicKeyToNpub(pubkey),
    loginMethod: "extension",
  };
}

function privateKeyToSnapshot(
  normalized: NormalizedPrivateKey,
): BnosAuthSnapshot {
  return {
    pubkey: normalized.pubkey,
    npub: normalized.npub,
    loginMethod: "nsec",
    privateKeyHex: normalized.privateKeyHex,
    nsec: normalized.nsec,
  };
}
