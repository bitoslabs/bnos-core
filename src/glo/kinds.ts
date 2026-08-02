import {
  NOSTR_KINDS,
  getKindLifecycle,
} from "../events/kinds.js";
import type { KnownGloObjectType } from "./model.js";
import type { GloEventLifecycle } from "./types.js";

/**
 * Nostr kinds used by GLO. Known BNOS objects keep their domain kind so relay
 * filters and other clients can identify the object without decoding content.
 * Kind 30078 is reserved as the fallback for extension object types.
 */
export const GLO_KINDS = {
  PROFILE: NOSTR_KINDS.PROFILE,
  DELETE: NOSTR_KINDS.DELETION,
  APPLICATION_DATA: NOSTR_KINDS.STORE_SETTINGS,
  ORGANIZATION: NOSTR_KINDS.STORE_SETTINGS,
  LOCATION: NOSTR_KINDS.BRANCH,
  CATALOG_CATEGORY: NOSTR_KINDS.CATEGORY,
  CATALOG_UNIT: NOSTR_KINDS.UNIT,
  CATALOG_PRODUCT: NOSTR_KINDS.PRODUCT,
  CATALOG_MODIFIER_GROUP: NOSTR_KINDS.MODIFIER_GROUP,
  COMMERCE_ORDER: NOSTR_KINDS.ORDER,
  COMMERCE_PAYMENT: NOSTR_KINDS.PAYMENT,
  COMMERCE_REFUND: NOSTR_KINDS.REFUND,
  CRM_CUSTOMER: NOSTR_KINDS.CUSTOMER,
  IDENTITY_STAFF: NOSTR_KINDS.STAFF_MEMBER,
  SHIFT: NOSTR_KINDS.SHIFT,
  CASH_EVENT: NOSTR_KINDS.CASH_EVENT,
  INVENTORY_ADJUSTMENT: NOSTR_KINDS.STOCK_ADJUSTMENT,
  SUBSCRIPTION_PLAN: NOSTR_KINDS.SYSTEM_PLAN,
  SUBSCRIPTION: NOSTR_KINDS.SYSTEM_SUBSCRIPTION,
  SUBSCRIPTION_INVOICE: NOSTR_KINDS.SYSTEM_INVOICE,
  SUBSCRIPTION_PAYMENT: NOSTR_KINDS.SYSTEM_PAYMENT,
  SUBSCRIPTION_USAGE: NOSTR_KINDS.SYSTEM_USAGE_SNAPSHOT,
  SUBSCRIPTION_PROVIDER: NOSTR_KINDS.SYSTEM_PAYMENT_PROVIDER,
} as const;

export type GloKind = (typeof GLO_KINDS)[keyof typeof GLO_KINDS];

export const GLO_KIND_BY_TYPE = {
  organization: GLO_KINDS.ORGANIZATION,
  location: GLO_KINDS.LOCATION,
  "catalog.category": GLO_KINDS.CATALOG_CATEGORY,
  "catalog.unit": GLO_KINDS.CATALOG_UNIT,
  "catalog.product": GLO_KINDS.CATALOG_PRODUCT,
  "catalog.modifier-group": GLO_KINDS.CATALOG_MODIFIER_GROUP,
  "commerce.order": GLO_KINDS.COMMERCE_ORDER,
  "commerce.payment": GLO_KINDS.COMMERCE_PAYMENT,
  "commerce.refund": GLO_KINDS.COMMERCE_REFUND,
  "crm.customer": GLO_KINDS.CRM_CUSTOMER,
  "identity.staff": GLO_KINDS.IDENTITY_STAFF,
  "shift": GLO_KINDS.SHIFT,
  "cash-event": GLO_KINDS.CASH_EVENT,
  "inventory.adjustment": GLO_KINDS.INVENTORY_ADJUSTMENT,
  "subscription.plan": GLO_KINDS.SUBSCRIPTION_PLAN,
  "subscription.subscription": GLO_KINDS.SUBSCRIPTION,
  "subscription.invoice": GLO_KINDS.SUBSCRIPTION_INVOICE,
  "subscription.payment": GLO_KINDS.SUBSCRIPTION_PAYMENT,
  "subscription.usage": GLO_KINDS.SUBSCRIPTION_USAGE,
  "subscription.provider": GLO_KINDS.SUBSCRIPTION_PROVIDER,
} as const satisfies Record<KnownGloObjectType, number>;

export const GLO_OBJECT_KINDS = [
  ...new Set([
    ...Object.values(GLO_KIND_BY_TYPE),
    GLO_KINDS.APPLICATION_DATA,
  ]),
] as readonly number[];

export const getGloKindForType = (type: string): number =>
  (GLO_KIND_BY_TYPE as Readonly<Record<string, number>>)[type] ??
  GLO_KINDS.APPLICATION_DATA;

export const getEventLifecycle = (kind: number): GloEventLifecycle => {
  return getKindLifecycle(kind);
};

export type GloKindDefinition = {
  kind: GloKind;
  name: string;
  lifecycle: GloEventLifecycle;
  standard: string;
  purpose: string;
};

export const GLO_KIND_DEFINITIONS: readonly GloKindDefinition[] = [
  {
    kind: GLO_KINDS.PROFILE,
    name: "PROFILE",
    lifecycle: "replaceable",
    standard: "NIP-01",
    purpose: "Nostr user profile metadata",
  },
  {
    kind: GLO_KINDS.DELETE,
    name: "DELETE",
    lifecycle: "regular",
    standard: "NIP-09",
    purpose: "Deletion request for a GLO object event or address",
  },
  {
    kind: GLO_KINDS.APPLICATION_DATA,
    name: "APPLICATION_DATA",
    lifecycle: "addressable",
    standard: "NIP-78",
    purpose: "Fallback carrier for extension GLO object types",
  },
  ...Object.entries(GLO_KIND_BY_TYPE)
    .filter(([, kind]) => kind !== GLO_KINDS.APPLICATION_DATA)
    .map(([type, kind]) => ({
      kind,
      name: type,
      lifecycle: getEventLifecycle(kind),
      standard: "BNOS registry draft",
      purpose: `Canonical ${type} object`,
    })),
] as const;

export const isAddressableKind = (kind: number) =>
  getEventLifecycle(kind) === "addressable";

export const isReplaceableKind = (kind: number) => {
  const lifecycle = getEventLifecycle(kind);
  return lifecycle === "replaceable" || lifecycle === "addressable";
};
