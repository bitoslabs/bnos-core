export {
  mapLegacyCustomerData,
  mapLegacyOrderData,
  mapLegacyOrganizationData,
  mapLegacyProductData,
} from "./adapters.js";

export {
  GLO_KIND_DEFINITIONS,
  GLO_KIND_BY_TYPE,
  GLO_KINDS,
  GLO_OBJECT_KINDS,
  getEventLifecycle,
  getGloKindForType,
  isAddressableKind,
  isReplaceableKind,
  type GloKind,
  type GloKindDefinition,
} from "./kinds.js";

export {
  GLO_OBJECT_TYPES,
  GLO_SPEC,
  GLO_VERSION,
  createGloObject,
  isGloObject,
  type GloCategory,
  type GloCustomer,
  type GloDataByType,
  type GloLocation,
  type GloObject,
  type GloObjectFor,
  type GloObjectInput,
  type GloObjectType,
  type GloOrder,
  type GloOrderLine,
  type GloOrganization,
  type GloPayment,
  type GloShift,
  type GloCashEvent,
  type GloProduct,
  type GloScope,
  type GloSubscription,
  type GloUnit,
  type KnownGloObjectType,
} from "./model.js";

export {
  GLO_LABEL_NAMESPACE,
  createGloAddress,
  createGloDeletionTemplate,
  createGloEventTemplate,
  createGloFilter,
  createGloIdentifier,
  createGloTags,
  decodeGloContent,
  encodeGloContent,
  getTagValue,
  getTagValues,
  parseGloEvent,
  type ParsedGloEvent,
} from "./nostr.js";

export {
  LEGACY_BNOS_KINDS,
  LEGACY_KIND_TO_GLO_TYPE,
  convertLegacyEventToGlo,
  type LegacyMigrationResult,
} from "./legacy.js";

export type {
  GloEncryption,
  GloEventLifecycle,
  GloEventTemplate,
  GloExtensions,
  GloExtensionValue,
  GloNostrEvent,
  GloTag,
  GloUnsignedEvent,
  GloVisibility,
} from "./types.js";
