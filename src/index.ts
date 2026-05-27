export {
  NOSTR_KINDS,
  getKindName,
  isReplaceableKind,
  type NostrKind,
} from "./events/kinds";

export {
  signNostrEvent,
  type NostrExtensionSigner,
  type SignNostrEventOptions,
} from "./events/signing";

export {
  closeRelays,
  destroyRelayPool,
  ensureRelayConnected,
  getRelayConnectionStatus,
  normalizeRelayUrls,
  preconnectRelays,
  pruneIdleRelays,
  publishToRelays,
  queryRelays,
} from "./relays";

export {
  BNOS_AUTH_STORAGE_KEYS,
  createAuthSnapshotFromPrivateKey,
  normalizePrivateKey,
  normalizePublicKey,
  normalizeSecretKey,
  publicKeyToNpub,
  readCanonicalAuthSnapshot,
  readLegacyBnosSpaceAuthSnapshot,
  type BnosAuthSnapshot,
  type BnosLoginMethod,
  type NormalizedPrivateKey,
  type StorageLike,
} from "./auth";
