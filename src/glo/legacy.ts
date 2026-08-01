import {
  createGloObject,
  type GloObject,
  type GloObjectType,
  type GloScope,
} from "./model.js";
import { createGloEventTemplate, getTagValue } from "./nostr.js";
import type {
  GloEventTemplate,
  GloUnsignedEvent,
  GloVisibility,
} from "./types.js";

/**
 * Deployed BNOS/BitDigo kinds. These are compatibility identifiers, not a
 * claim on globally standardized Nostr semantics.
 */
export const LEGACY_BNOS_KINDS = {
  STORE_SETTINGS: 30078,
  STORE_PROFILE: 30079,
  PRODUCT: 30100,
  CATEGORY: 30101,
  UNIT: 30102,
  MODIFIER_GROUP: 30103,
  ORDER: 30200,
  PAYMENT: 30201,
  REFUND: 30202,
  CUSTOMER: 30300,
  STOCK_ADJUSTMENT: 30400,
  STAFF_MEMBER: 30500,
  BRANCH: 30600,
  SYSTEM_PLAN: 30960,
  SYSTEM_SUBSCRIPTION: 30961,
  SYSTEM_INVOICE: 30962,
  SYSTEM_PAYMENT: 30963,
  SYSTEM_USAGE_SNAPSHOT: 30964,
  SYSTEM_PAYMENT_PROVIDER: 30965,
} as const;

export const LEGACY_KIND_TO_GLO_TYPE: Readonly<Record<number, GloObjectType>> = {
  [LEGACY_BNOS_KINDS.STORE_SETTINGS]: "organization",
  [LEGACY_BNOS_KINDS.STORE_PROFILE]: "organization",
  [LEGACY_BNOS_KINDS.PRODUCT]: "catalog.product",
  [LEGACY_BNOS_KINDS.CATEGORY]: "catalog.category",
  [LEGACY_BNOS_KINDS.UNIT]: "catalog.unit",
  [LEGACY_BNOS_KINDS.MODIFIER_GROUP]: "catalog.modifier-group",
  [LEGACY_BNOS_KINDS.ORDER]: "commerce.order",
  [LEGACY_BNOS_KINDS.PAYMENT]: "commerce.payment",
  [LEGACY_BNOS_KINDS.REFUND]: "commerce.refund",
  [LEGACY_BNOS_KINDS.CUSTOMER]: "crm.customer",
  [LEGACY_BNOS_KINDS.STOCK_ADJUSTMENT]: "inventory.adjustment",
  [LEGACY_BNOS_KINDS.STAFF_MEMBER]: "identity.staff",
  [LEGACY_BNOS_KINDS.BRANCH]: "location",
  [LEGACY_BNOS_KINDS.SYSTEM_PLAN]: "subscription.plan",
  [LEGACY_BNOS_KINDS.SYSTEM_SUBSCRIPTION]: "subscription.subscription",
  [LEGACY_BNOS_KINDS.SYSTEM_INVOICE]: "subscription.invoice",
  [LEGACY_BNOS_KINDS.SYSTEM_PAYMENT]: "subscription.payment",
  [LEGACY_BNOS_KINDS.SYSTEM_USAGE_SNAPSHOT]: "subscription.usage",
  [LEGACY_BNOS_KINDS.SYSTEM_PAYMENT_PROVIDER]: "subscription.provider",
};

export type LegacyMigrationResult = {
  object: GloObject<unknown>;
  template: GloEventTemplate;
};

const parseLegacyContent = (content: string): unknown => {
  try {
    return JSON.parse(content);
  } catch {
    return { value: content };
  }
};

export const convertLegacyEventToGlo = (
  event: GloUnsignedEvent,
  options: {
    type?: GloObjectType;
    id?: string;
    scope?: GloScope;
    visibility?: GloVisibility;
    client?: string;
  } = {},
): LegacyMigrationResult => {
  const type = options.type ?? LEGACY_KIND_TO_GLO_TYPE[event.kind];
  if (!type) {
    throw new Error(
      `Legacy kind ${event.kind} has no GLO type mapping; pass options.type`,
    );
  }
  const id = options.id ?? getTagValue(event.tags, "d");
  if (!id) throw new Error("Legacy event has no d tag; pass options.id");

  const organizationId =
    options.scope?.organizationId ??
    getTagValue(event.tags, "organization") ??
    getTagValue(event.tags, "company") ??
    getTagValue(event.tags, "c");
  const locationId =
    options.scope?.locationId ??
    getTagValue(event.tags, "location") ??
    getTagValue(event.tags, "branch") ??
    getTagValue(event.tags, "b");

  const object = createGloObject({
    type,
    id,
    scope: {
      ...(options.scope ?? {}),
      ...(organizationId ? { organizationId } : {}),
      ...(locationId ? { locationId } : {}),
    },
    visibility: options.visibility ?? "organization",
    data: parseLegacyContent(event.content),
    extensions: {
      "org.bitos.bnos.legacy": {
        kind: event.kind,
        dTag: id,
      },
    },
  });

  return {
    object,
    template: createGloEventTemplate(object, {
      createdAt: event.created_at,
      client: options.client,
      summary: `Migrated ${type} ${id}`,
    }),
  };
};
