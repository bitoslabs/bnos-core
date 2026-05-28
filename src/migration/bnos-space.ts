import { NOSTR_KINDS } from "../events/kinds";
import type { UnsignedNostrEvent } from "../types/nostr";

export type LegacyBnosSpaceShopConfig = {
  name?: string;
  address?: string;
  phone?: string;
  email?: string;
  logo?: string;
  currency?: string;
  timezone?: string;
  language?: string;
  defaultBranchId?: string;
  taxRate?: number;
  tipEnabled?: boolean;
  receiptFooter?: string;
  shopType?: string;
  visibility?: "public" | "private" | string;
  enabledFeatures?: Record<string, boolean>;
  marketplaceDescription?: string;
  tags?: string[];
  platformTag?: string;
  nip05?: string;
  lud16?: string;
  services?: string[];
  acceptsLightning?: boolean;
  acceptsBitcoin?: boolean;
  isListed?: boolean;
  marketplaceJoinedAt?: string;
  geolocation?: Record<string, unknown>;
  businessHours?: Record<string, unknown>;
  chatSettings?: { enabled: boolean };
};

export type LegacyBnosSpaceStoreSettings = {
  companyName?: string;
  companyEmail?: string;
  companyPhone?: string;
  companyAddress?: string;
  taxNumber?: string;
  defaultCurrency?: string;
  defaultLanguage?: string;
  timezone?: string;
  general?: {
    storeName?: string;
    storeAddress?: string;
    storePhone?: string;
    storeEmail?: string;
    storeLogo?: string;
    defaultCurrency?: string;
    taxRate?: number;
    tipEnabled?: boolean;
    receiptFooter?: string;
    language?: string;
    timezone?: string;
    enabledFeatures?: Record<string, boolean>;
  };
  lightning?: Record<string, unknown>;
  security?: Record<string, unknown>;
  marketplace?: {
    visibility?: "public" | "private" | string;
    shopType?: string;
    isListed?: boolean;
    marketplaceJoinedAt?: string;
    marketplaceDescription?: string;
    nip05?: string;
    lud16?: string;
    services?: string[];
    acceptsLightning?: boolean;
    acceptsBitcoin?: boolean;
    tags?: string[];
    platformTag?: string;
    geolocation?: Record<string, unknown>;
    businessHours?: Record<string, unknown>;
  };
  relays?: unknown[];
  chatSettings?: { enabled: boolean };
  updatedAt?: string;
};

export type LegacyBnosSpaceBranch = {
  id: string;
  name: string;
  code: string;
  nostrPubkey?: string;
  bolt12Offer?: string;
  address?: string;
  status?: "active" | "inactive" | string;
};

export type BnosSpaceMigrationSnapshot = {
  pubkey: string;
  settings?: LegacyBnosSpaceStoreSettings | null;
  shopConfig?: LegacyBnosSpaceShopConfig | null;
  branches?: LegacyBnosSpaceBranch[];
  currentBranchId?: string | null;
  companyId?: string;
  now?: number;
};

export type BnosSpaceMigrationDraft<TData = unknown> = {
  table: "storeSettings" | "branches";
  dTag: string;
  companyId: string;
  branchId?: string;
  data: TData;
  event: UnsignedNostrEvent;
  requiresEncryption: boolean;
};

const slugify = (value: string, fallback: string) => {
  const slug = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  return slug || fallback;
};

const firstString = (...values: Array<string | undefined | null>) =>
  values.find((value) => typeof value === "string" && value.trim().length > 0)?.trim();

export const deriveBnosSpaceCompanyId = (
  snapshot: Pick<BnosSpaceMigrationSnapshot, "pubkey" | "settings" | "shopConfig" | "companyId">,
) => {
  if (snapshot.companyId) return slugify(snapshot.companyId, "store-settings");
  const name = firstString(
    snapshot.settings?.general?.storeName,
    snapshot.settings?.companyName,
    snapshot.shopConfig?.name,
  );
  return slugify(name || `company-${snapshot.pubkey.slice(0, 12)}`, "store-settings");
};

export const convertBnosSpaceSettings = (
  snapshot: BnosSpaceMigrationSnapshot,
): BnosSpaceMigrationDraft | null => {
  const settings = snapshot.settings;
  const shop = snapshot.shopConfig;
  if (!settings && !shop) return null;

  const companyId = deriveBnosSpaceCompanyId(snapshot);
  const name = firstString(
    settings?.general?.storeName,
    settings?.companyName,
    shop?.name,
    "My Store",
  )!;
  const currency =
    settings?.general?.defaultCurrency ||
    settings?.defaultCurrency ||
    shop?.currency ||
    "LAK";
  const locale =
    settings?.general?.language ||
    settings?.defaultLanguage ||
    shop?.language ||
    "en-US";
  const timezone =
    settings?.general?.timezone || settings?.timezone || shop?.timezone || "Asia/Vientiane";
  const marketplace = {
    ...settings?.marketplace,
    visibility: shop?.visibility ?? settings?.marketplace?.visibility,
    shopType: shop?.shopType ?? settings?.marketplace?.shopType,
    isListed: shop?.isListed ?? settings?.marketplace?.isListed,
    marketplaceJoinedAt:
      shop?.marketplaceJoinedAt ?? settings?.marketplace?.marketplaceJoinedAt,
    marketplaceDescription:
      shop?.marketplaceDescription ?? settings?.marketplace?.marketplaceDescription,
    nip05: shop?.nip05 ?? settings?.marketplace?.nip05,
    lud16: shop?.lud16 ?? settings?.marketplace?.lud16,
    services: shop?.services ?? settings?.marketplace?.services,
    acceptsLightning:
      shop?.acceptsLightning ?? settings?.marketplace?.acceptsLightning,
    acceptsBitcoin: shop?.acceptsBitcoin ?? settings?.marketplace?.acceptsBitcoin,
    tags: shop?.tags ?? settings?.marketplace?.tags,
    platformTag: shop?.platformTag ?? settings?.marketplace?.platformTag ?? "bnos.space",
    geolocation: shop?.geolocation ?? settings?.marketplace?.geolocation,
    businessHours: shop?.businessHours ?? settings?.marketplace?.businessHours,
  };

  const data = {
    id: companyId,
    code: companyId,
    name,
    businessType: marketplace.shopType || "other",
    description: marketplace.marketplaceDescription,
    currency,
    currencySymbol: currency,
    taxRate: settings?.general?.taxRate ?? shop?.taxRate ?? 0,
    taxInclusive: false,
    address:
      firstString(settings?.general?.storeAddress, settings?.companyAddress, shop?.address)
        ? {
            line1: firstString(
              settings?.general?.storeAddress,
              settings?.companyAddress,
              shop?.address,
            ),
          }
        : undefined,
    phone: firstString(settings?.general?.storePhone, settings?.companyPhone, shop?.phone),
    email: firstString(settings?.general?.storeEmail, settings?.companyEmail, shop?.email),
    receiptFooter: firstString(settings?.general?.receiptFooter, shop?.receiptFooter),
    relays: settings?.relays,
    lightning: settings?.lightning,
    features: settings?.general?.enabledFeatures ?? shop?.enabledFeatures,
    locale,
    timezone,
    marketplace,
    chatSettings: settings?.chatSettings ?? shop?.chatSettings ?? { enabled: false },
    legacy: {
      source: "bnos-space",
      migratedAt: new Date((snapshot.now ?? Date.now()) * 1000).toISOString(),
      previousSettingsDTag: "store-settings",
      defaultBranchId: shop?.defaultBranchId,
      currentBranchId: snapshot.currentBranchId,
    },
  };

  return {
    table: "storeSettings",
    dTag: companyId,
    companyId,
    data,
    requiresEncryption: true,
    event: {
      pubkey: snapshot.pubkey,
      created_at: snapshot.now ?? Math.floor(Date.now() / 1000),
      kind: NOSTR_KINDS.STORE_SETTINGS,
      tags: [
        ["d", companyId],
        ["c", companyId],
        ["company", companyId],
        ["client", "bnos-space"],
        ["legacy", "bnos-space:v1"],
      ],
      content: JSON.stringify(data),
    },
  };
};

export const convertBnosSpaceBranches = (
  snapshot: BnosSpaceMigrationSnapshot,
): BnosSpaceMigrationDraft[] => {
  const companyId = deriveBnosSpaceCompanyId(snapshot);
  return (snapshot.branches || []).filter((branch) => branch.id).map((branch) => {
    const dTag = branch.id;
    const data = {
      id: dTag,
      name: branch.name || branch.code || dTag,
      code: branch.code || dTag,
      storeId: companyId,
      address: branch.address ? { line1: branch.address } : undefined,
      managerPubkey: branch.nostrPubkey,
      status: branch.status === "inactive" ? "inactive" : "active",
      metadata: {
        bolt12Offer: branch.bolt12Offer,
        legacySource: "bnos-space",
      },
    };

    return {
      table: "branches" as const,
      dTag,
      companyId,
      branchId: dTag,
      data,
      requiresEncryption: false,
      event: {
        pubkey: snapshot.pubkey,
        created_at: snapshot.now ?? Math.floor(Date.now() / 1000),
        kind: NOSTR_KINDS.BRANCH,
        tags: [
          ["d", dTag],
          ["c", companyId],
          ["company", companyId],
          ["b", dTag],
          ["branch", dTag],
          ["client", "bnos-space"],
          ["legacy", "bnos-space:v1"],
        ],
        content: JSON.stringify(data),
      },
    };
  });
};

export const createBnosSpaceSettingsMigrationDrafts = (
  snapshot: BnosSpaceMigrationSnapshot,
) => {
  const settingsDraft = convertBnosSpaceSettings(snapshot);
  return [
    ...(settingsDraft ? [settingsDraft] : []),
    ...convertBnosSpaceBranches(snapshot),
  ];
};
