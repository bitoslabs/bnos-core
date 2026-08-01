import { NOSTR_KINDS } from "../events/kinds.js";
import type { UnsignedNostrEvent } from "../types/nostr.js";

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

export type LegacyBnosSpaceProduct = {
  id: string;
  name: string;
  sku?: string;
  barcode?: string;
  description?: string;
  categoryId?: string;
  unitId?: string;
  price?: number;
  costPrice?: number;
  stock?: number;
  minStock?: number;
  branchId?: string;
  status?: "active" | "inactive" | string;
  image?: string;
  images?: string[];
  tags?: string[];
  taxable?: boolean;
  taxRate?: number;
  isPublic?: boolean;
  productType?: string;
  trackStock?: boolean;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
};

export type LegacyBnosSpaceCategory = {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  sortOrder?: number;
};

export type LegacyBnosSpaceUnit = {
  id: string;
  name: string;
  symbol: string;
};

export type LegacyBnosSpaceCustomer = {
  id: string;
  nostrPubkey?: string;
  name?: string;
  cardUid?: string;
  email?: string;
  phone?: string;
  lud16?: string;
  address?: string;
  notes?: string;
  tags?: string[];
  defaultPaymentTermId?: string;
  creditLimit?: number;
  currentBalance?: number;
  points?: number;
  tier?: "bronze" | "silver" | "gold" | "platinum" | string;
  totalSpent?: number;
  totalOrders?: number;
  visitCount?: number;
  lastVisit?: string | number;
  joinedAt?: string | number;
  zapRewards?: unknown[];
  [key: string]: unknown;
};

export type LegacyBnosSpaceOrderItem = {
  id?: string;
  productId?: string;
  quantity?: number;
  price?: number;
  total?: number;
  product?: {
    id?: string;
    name?: string;
    sku?: string;
    [key: string]: unknown;
  };
  selectedVariant?: {
    id?: string;
    name?: string;
    [key: string]: unknown;
  };
  selectedModifiers?: Array<{
    groupId?: string;
    id?: string;
    modifierId?: string;
    name?: string;
    price?: number;
    priceAdjustment?: number;
    quantity?: number;
    [key: string]: unknown;
  }>;
  notes?: string;
  [key: string]: unknown;
};

export type LegacyBnosSpacePaymentProof = {
  id?: string;
  orderId?: string;
  paymentHash?: string;
  preimage?: string;
  amount?: number;
  receivedAt?: string;
  method?: string;
  isOffline?: boolean;
  syncedAt?: string;
  nostrEventId?: string;
  [key: string]: unknown;
};

export type LegacyBnosSpaceOrder = {
  id: string;
  orderNumber?: number;
  code?: string;
  customer?: string;
  customerEmail?: string;
  customerPubkey?: string;
  branch?: string;
  date?: string;
  total?: number;
  totalSats?: number;
  currency?: string;
  status?: string;
  paymentMethod?: string;
  paymentProof?: LegacyBnosSpacePaymentProof;
  notes?: string;
  items?: LegacyBnosSpaceOrderItem[];
  tip?: number;
  tax?: number;
  discount?: number;
  appliedPromotions?: unknown[];
  loyaltyPointsEarned?: number;
  eReceiptId?: string;
  isOffline?: boolean;
  updatedAt?: string;
  orderType?: "dine_in" | "take_away" | "delivery" | "pickup" | string;
  tableNumber?: string;
  deliveryAddress?: string;
  customerPhone?: string;
  scheduledTime?: string;
  kitchenStatus?: string;
  kitchenNotes?: string;
  preparedAt?: string;
  servedAt?: string;
  priority?: string;
  tags?: string[];
  assignedStaff?: string[];
  shippingInfo?: Record<string, unknown>;
  customFields?: unknown[];
  fulfillment?: Record<string, unknown>;
  [key: string]: unknown;
};

export type LegacyBnosSpacePromotionTier = {
  minQuantity?: number;
  discountType?: "percentage" | "fixed" | string;
  discountValue?: number;
  [key: string]: unknown;
};

export type LegacyBnosSpacePromotion = {
  id: string;
  name: string;
  description?: string;
  type?: "bogo" | "discount" | "bundle" | "freebie" | "tiered" | string;
  status?: "active" | "inactive" | "scheduled" | "expired" | string;
  scope?: "all" | "products" | "categories" | string;
  triggerProductIds?: string[];
  triggerQuantity?: number;
  triggerCategoryIds?: string[];
  discountType?: "percentage" | "fixed" | string;
  discountValue?: number;
  tiers?: LegacyBnosSpacePromotionTier[];
  rewardType?: "free_product" | "discount" | "percentage_off" | string;
  rewardProductIds?: string[];
  rewardQuantity?: number;
  rewardDiscount?: number;
  rewardPercentage?: number;
  minOrderValue?: number;
  minQuantity?: number;
  customerTiers?: string[];
  firstOrderOnly?: boolean;
  maxItemsAffected?: number;
  startDate?: string;
  endDate?: string;
  daysOfWeek?: number[];
  startTime?: string;
  endTime?: string;
  maxUsesPerOrder?: number;
  maxUsesPerCustomer?: number;
  maxUsesTotal?: number;
  usageCount?: number;
  stackable?: boolean;
  excludePromotionIds?: string[];
  priority?: number;
  badgeText?: string;
  badgeColor?: string;
  highlightOnPOS?: boolean;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
  [key: string]: unknown;
};

export type LegacyBnosSpaceStockAdjustment = {
  id: string;
  productId: string;
  branchId?: string;
  previousStock?: number;
  newStock?: number;
  adjustment?: number;
  reason?: string;
  notes?: string;
  staffId?: string;
  createdAt?: number | string;
  nostrEventId?: string;
  synced?: boolean;
  [key: string]: unknown;
};

export type LegacyBnosSpaceStaff = {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  pin?: string;
  role?: string;
  permissions?: Record<string, unknown> | string[] | null;
  branchId?: string;
  branchIds?: string[];
  isActive?: boolean;
  avatar?: string;
  npub?: string;
  pubkeyHex?: string;
  authMethod?: string;
  passwordHash?: string;
  permissionGrantId?: string;
  grantedBy?: string;
  grantedAt?: string;
  expiresAt?: string;
  revokedAt?: string;
  revocationReason?: string;
  failedLoginAttempts?: number;
  lockedUntil?: string;
  mustChangePassword?: boolean;
  createdAt?: string | number;
  updatedAt?: string | number;
  lastLoginAt?: string;
  deletedAt?: string;
  nostrEventId?: string;
  synced?: boolean;
  [key: string]: unknown;
};

export type BnosSpaceMigrationSnapshot = {
  pubkey: string;
  settings?: LegacyBnosSpaceStoreSettings | null;
  shopConfig?: LegacyBnosSpaceShopConfig | null;
  branches?: LegacyBnosSpaceBranch[];
  products?: LegacyBnosSpaceProduct[];
  categories?: LegacyBnosSpaceCategory[];
  units?: LegacyBnosSpaceUnit[];
  customers?: LegacyBnosSpaceCustomer[];
  orders?: LegacyBnosSpaceOrder[];
  promotions?: LegacyBnosSpacePromotion[];
  stockAdjustments?: LegacyBnosSpaceStockAdjustment[];
  staff?: LegacyBnosSpaceStaff[];
  currentBranchId?: string | null;
  companyId?: string;
  now?: number;
};

export type BnosSpaceMigrationDraft<TData = unknown> = {
  table:
    | "storeSettings"
    | "branches"
    | "products"
    | "categories"
    | "units"
    | "customers"
    | "orders"
    | "payments"
    | "promotions"
    | "stockAdjustments"
    | "staff";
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
  values
    .find((value) => typeof value === "string" && value.trim().length > 0)
    ?.trim();

const toTimestamp = (value: string | number | undefined, fallback: number) => {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value > 10000000000 ? Math.floor(value) : Math.floor(value * 1000);
  }
  if (typeof value === "string" && value.trim()) {
    const parsed = Date.parse(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
};

const segmentFromLegacyCustomer = (customer: LegacyBnosSpaceCustomer) => {
  if (customer.tier === "gold" || customer.tier === "platinum") return "vip";
  if ((customer.visitCount ?? 0) > 0 || (customer.totalSpent ?? 0) > 0)
    return "regular";
  return "new";
};

const normalizeOrderType = (orderType?: string) => {
  if (orderType === "dine_in" || orderType === "delivery") return orderType;
  if (orderType === "take_away" || orderType === "pickup") return "takeaway";
  return "takeaway";
};

const normalizeOrderStatus = (status?: string, kitchenStatus?: string) => {
  const allowed = [
    "pending",
    "confirmed",
    "preparing",
    "ready",
    "served",
    "completed",
    "cancelled",
    "refunded",
    "partially_refunded",
  ];
  if (status && allowed.includes(status)) return status;
  if (kitchenStatus && allowed.includes(kitchenStatus)) return kitchenStatus;
  return "pending";
};

const normalizePaymentStatus = (status?: string) => {
  const allowed = [
    "pending",
    "processing",
    "completed",
    "failed",
    "cancelled",
    "refunded",
    "expired",
    "offline_pending",
    "partially_refunded",
  ];
  return status && allowed.includes(status) ? status : "pending";
};

const normalizePaymentMethod = (method?: string) => {
  if (method === "bolt12" || method === "lnurl") return "lightning";
  if (method === "onchain" || method === "bitcoin" || method === "usdt") {
    return "cryptocurrency";
  }
  return method || "other";
};

const normalizePromotionType = (promotion: LegacyBnosSpacePromotion) => {
  if (promotion.type === "bogo") return "bogo";
  if (
    promotion.type === "discount" &&
    promotion.discountType === "percentage"
  ) {
    return "discount_percent";
  }
  if (promotion.type === "discount") return "discount_fixed";
  if (promotion.type === "tiered") return "spend_x_get_y";
  if (promotion.type === "freebie" || promotion.type === "bundle")
    return "spend_x_get_y";
  return "discount_fixed";
};

const promotionValue = (promotion: LegacyBnosSpacePromotion) => {
  if (promotion.discountValue !== undefined) return promotion.discountValue;
  if (promotion.rewardPercentage !== undefined)
    return promotion.rewardPercentage;
  if (promotion.rewardDiscount !== undefined) return promotion.rewardDiscount;
  return 0;
};

const normalizeAdjustmentReason = (reason?: string) => {
  if (reason === "purchase" || reason === "received") return "restock";
  if (reason === "returned") return "return";
  if (reason === "count") return "initial_count";
  const allowed = [
    "sale",
    "restock",
    "return",
    "damaged",
    "expired",
    "lost",
    "theft",
    "transfer_in",
    "transfer_out",
    "correction",
    "initial_count",
    "waste",
    "sample",
    "other",
  ];
  return reason && allowed.includes(reason) ? reason : "other";
};

const normalizeStaffRole = (role?: string) => {
  if (role === "owner" || role === "admin" || role === "cashier") return role;
  if (role === "staff") return "cashier";
  return "viewer";
};

const staffPermissionStrings = (
  permissions?: LegacyBnosSpaceStaff["permissions"],
) => {
  if (Array.isArray(permissions))
    return permissions.filter(
      (value): value is string => typeof value === "string",
    );
  if (!permissions || typeof permissions !== "object") return [];
  return Object.entries(permissions)
    .filter(([, value]) => Boolean(value))
    .map(([key]) => key);
};

export const deriveBnosSpaceCompanyId = (
  snapshot: Pick<
    BnosSpaceMigrationSnapshot,
    "pubkey" | "settings" | "shopConfig" | "companyId"
  >,
) => {
  if (snapshot.companyId) return slugify(snapshot.companyId, "store-settings");
  const name = firstString(
    snapshot.settings?.general?.storeName,
    snapshot.settings?.companyName,
    snapshot.shopConfig?.name,
  );
  return slugify(
    name || `company-${snapshot.pubkey.slice(0, 12)}`,
    "store-settings",
  );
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
    settings?.general?.timezone ||
    settings?.timezone ||
    shop?.timezone ||
    "Asia/Vientiane";
  const marketplace = {
    ...settings?.marketplace,
    visibility: shop?.visibility ?? settings?.marketplace?.visibility,
    shopType: shop?.shopType ?? settings?.marketplace?.shopType,
    isListed: shop?.isListed ?? settings?.marketplace?.isListed,
    marketplaceJoinedAt:
      shop?.marketplaceJoinedAt ?? settings?.marketplace?.marketplaceJoinedAt,
    marketplaceDescription:
      shop?.marketplaceDescription ??
      settings?.marketplace?.marketplaceDescription,
    nip05: shop?.nip05 ?? settings?.marketplace?.nip05,
    lud16: shop?.lud16 ?? settings?.marketplace?.lud16,
    services: shop?.services ?? settings?.marketplace?.services,
    acceptsLightning:
      shop?.acceptsLightning ?? settings?.marketplace?.acceptsLightning,
    acceptsBitcoin:
      shop?.acceptsBitcoin ?? settings?.marketplace?.acceptsBitcoin,
    tags: shop?.tags ?? settings?.marketplace?.tags,
    platformTag:
      shop?.platformTag ?? settings?.marketplace?.platformTag ?? "bnos.space",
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
    address: firstString(
      settings?.general?.storeAddress,
      settings?.companyAddress,
      shop?.address,
    )
      ? {
          line1: firstString(
            settings?.general?.storeAddress,
            settings?.companyAddress,
            shop?.address,
          ),
        }
      : undefined,
    phone: firstString(
      settings?.general?.storePhone,
      settings?.companyPhone,
      shop?.phone,
    ),
    email: firstString(
      settings?.general?.storeEmail,
      settings?.companyEmail,
      shop?.email,
    ),
    receiptFooter: firstString(
      settings?.general?.receiptFooter,
      shop?.receiptFooter,
    ),
    relays: settings?.relays,
    lightning: settings?.lightning,
    features: settings?.general?.enabledFeatures ?? shop?.enabledFeatures,
    locale,
    timezone,
    marketplace,
    chatSettings: settings?.chatSettings ??
      shop?.chatSettings ?? { enabled: false },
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
  return (snapshot.branches || [])
    .filter((branch) => branch.id)
    .map((branch) => {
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

const normalizeProductType = (productType?: string) => {
  if (productType === "service" || productType === "digital")
    return productType;
  return "standard";
};

export const convertBnosSpaceCategories = (
  snapshot: BnosSpaceMigrationSnapshot,
): BnosSpaceMigrationDraft[] => {
  const companyId = deriveBnosSpaceCompanyId(snapshot);
  return (snapshot.categories || [])
    .filter((category) => category.id)
    .map((category) => {
      const data = {
        id: category.id,
        name: category.name || category.id,
        description: category.description,
        icon: category.icon,
        sortOrder: category.sortOrder ?? 0,
        active: true,
        metadata: {
          legacySource: "bnos-space",
          companyId,
        },
      };

      return {
        table: "categories" as const,
        dTag: category.id,
        companyId,
        data,
        requiresEncryption: false,
        event: {
          pubkey: snapshot.pubkey,
          created_at: snapshot.now ?? Math.floor(Date.now() / 1000),
          kind: NOSTR_KINDS.CATEGORY,
          tags: [
            ["d", category.id],
            ["c", companyId],
            ["company", companyId],
            ["name", data.name],
            ["client", "bnos-space"],
            ["legacy", "bnos-space:v1"],
          ],
          content: JSON.stringify(data),
        },
      };
    });
};

export const convertBnosSpaceUnits = (
  snapshot: BnosSpaceMigrationSnapshot,
): BnosSpaceMigrationDraft[] => {
  const companyId = deriveBnosSpaceCompanyId(snapshot);
  return (snapshot.units || [])
    .filter((unit) => unit.id)
    .map((unit) => {
      const data = {
        id: unit.id,
        name: unit.name || unit.id,
        symbol: unit.symbol || unit.id,
        type: "custom",
        metadata: {
          legacySource: "bnos-space",
          companyId,
        },
      };

      return {
        table: "units" as const,
        dTag: unit.id,
        companyId,
        data,
        requiresEncryption: false,
        event: {
          pubkey: snapshot.pubkey,
          created_at: snapshot.now ?? Math.floor(Date.now() / 1000),
          kind: NOSTR_KINDS.UNIT,
          tags: [
            ["d", unit.id],
            ["c", companyId],
            ["company", companyId],
            ["name", data.name],
            ["symbol", data.symbol],
            ["client", "bnos-space"],
            ["legacy", "bnos-space:v1"],
          ],
          content: JSON.stringify(data),
        },
      };
    });
};

export const convertBnosSpaceProducts = (
  snapshot: BnosSpaceMigrationSnapshot,
): BnosSpaceMigrationDraft[] => {
  const companyId = deriveBnosSpaceCompanyId(snapshot);
  return (snapshot.products || [])
    .filter((product) => product.id)
    .map((product) => {
      const visible = product.isPublic !== false;
      const data = {
        id: product.id,
        name: product.name || product.sku || product.id,
        description: product.description,
        status: product.status === "inactive" ? "inactive" : "active",
        categoryId: product.categoryId || "all",
        images: product.images?.length
          ? product.images
          : product.image
            ? [product.image]
            : [],
        pricing: {
          price: product.price ?? 0,
          costPrice: product.costPrice,
          taxRate: product.taxRate,
          taxInclusive: false,
        },
        unitId: product.unitId,
        sku: product.sku,
        barcode: product.barcode,
        tags: product.tags || [],
        available: product.status !== "inactive",
        isPublic: visible,
        visibility: visible ? "public" : "private",
        trackInventory:
          product.trackStock ??
          normalizeProductType(product.productType) === "standard",
        inventory: {
          lowStockThreshold: product.minStock,
          defaultBranchStockId: product.branchId,
        },
        type: normalizeProductType(product.productType),
        trackStock: product.trackStock,
        metadata: {
          legacySource: "bnos-space",
          companyId,
          branchId: product.branchId,
          stock: product.stock,
          original: product,
        },
      };

      return {
        table: "products" as const,
        dTag: product.id,
        companyId,
        branchId: product.branchId,
        data,
        requiresEncryption: !visible,
        event: {
          pubkey: snapshot.pubkey,
          created_at: snapshot.now ?? Math.floor(Date.now() / 1000),
          kind: NOSTR_KINDS.PRODUCT,
          tags: [
            ["d", product.id],
            ["c", companyId],
            ["company", companyId],
            ...(product.branchId
              ? [
                  ["b", product.branchId],
                  ["branch", product.branchId],
                ]
              : []),
            ["name", data.name],
            ...(product.sku ? [["sku", product.sku]] : []),
            ["category", data.categoryId],
            ["status", data.status],
            ["public", visible ? "true" : "false"],
            ["client", "bnos-space"],
            ["legacy", "bnos-space:v1"],
          ],
          content: JSON.stringify(data),
        },
      };
    });
};

export const convertBnosSpaceCustomers = (
  snapshot: BnosSpaceMigrationSnapshot,
): BnosSpaceMigrationDraft[] => {
  const companyId = deriveBnosSpaceCompanyId(snapshot);
  const fallbackMs = (snapshot.now ?? Math.floor(Date.now() / 1000)) * 1000;

  return (snapshot.customers || [])
    .filter((customer) => customer.id)
    .map((customer) => {
      const createdAt = toTimestamp(customer.joinedAt, fallbackMs);
      const updatedAt = toTimestamp(customer.lastVisit, createdAt);
      const totalOrders = customer.totalOrders ?? customer.visitCount ?? 0;
      const totalSpend = customer.totalSpent ?? 0;
      const customFields = {
        lud16: customer.lud16,
        cardUid: customer.cardUid,
        defaultPaymentTermId: customer.defaultPaymentTermId,
        creditLimit: customer.creditLimit,
        currentBalance: customer.currentBalance,
      };
      const data = {
        id: customer.id,
        name:
          firstString(
            customer.name,
            customer.phone,
            customer.email,
            customer.nostrPubkey,
          ) || customer.id,
        email: customer.email,
        phone: customer.phone,
        pubkey: customer.nostrPubkey,
        address: customer.address,
        segment: segmentFromLegacyCustomer(customer),
        loyaltyPoints: customer.points ?? 0,
        membershipTierId: customer.tier,
        totalSpend,
        totalOrders,
        averageOrderValue: totalOrders > 0 ? totalSpend / totalOrders : 0,
        firstOrderAt: createdAt,
        lastOrderAt: updatedAt,
        notes: customer.notes ? [customer.notes] : [],
        tags: customer.tags || [],
        customFields,
        metadata: {
          legacySource: "bnos-space",
          companyId,
          tier: customer.tier,
          visitCount: customer.visitCount ?? 0,
          joinedAt: customer.joinedAt,
          lastVisit: customer.lastVisit,
          zapRewards: customer.zapRewards || [],
          original: customer,
        },
        active: true,
        createdAt,
        updatedAt,
      };

      return {
        table: "customers" as const,
        dTag: customer.id,
        companyId,
        data,
        requiresEncryption: true,
        event: {
          pubkey: snapshot.pubkey,
          created_at: snapshot.now ?? Math.floor(Date.now() / 1000),
          kind: NOSTR_KINDS.CUSTOMER,
          tags: [
            ["d", customer.id],
            ["c", companyId],
            ["company", companyId],
            ...(customer.nostrPubkey ? [["p", customer.nostrPubkey]] : []),
            ["client", "bnos-space"],
            ["legacy", "bnos-space:v1"],
          ],
          content: JSON.stringify(data),
        },
      };
    });
};

export const convertBnosSpaceOrders = (
  snapshot: BnosSpaceMigrationSnapshot,
): BnosSpaceMigrationDraft[] => {
  const companyId = deriveBnosSpaceCompanyId(snapshot);

  return (snapshot.orders || [])
    .filter((order) => order.id)
    .flatMap((order) => {
      const createdAt = toTimestamp(
        order.date,
        (snapshot.now ?? Math.floor(Date.now() / 1000)) * 1000,
      );
      const updatedAt = toTimestamp(order.updatedAt, createdAt);
      const subtotal = (order.items || []).reduce(
        (sum, item) =>
          sum + (item.total ?? (item.price ?? 0) * (item.quantity ?? 0)),
        0,
      );
      const status = normalizeOrderStatus(order.status, order.kitchenStatus);
      const paymentMethod = normalizePaymentMethod(order.paymentMethod);
      const branchId = order.branch || snapshot.currentBranchId || undefined;
      const orderData = {
        id: order.id,
        orderNumber: order.orderNumber ?? 0,
        type: normalizeOrderType(order.orderType),
        status,
        items: (order.items || []).map((item, index) => ({
          id: item.id || `${order.id}-item-${index + 1}`,
          productId:
            item.productId ||
            item.product?.id ||
            item.id ||
            `item-${index + 1}`,
          productName:
            item.product?.name ||
            item.productId ||
            item.id ||
            `Item ${index + 1}`,
          variantId: item.selectedVariant?.id,
          variantName: item.selectedVariant?.name,
          quantity: item.quantity ?? 1,
          unitPrice: item.price ?? 0,
          lineTotal: item.total ?? (item.price ?? 0) * (item.quantity ?? 1),
          modifiers: item.selectedModifiers?.map((modifier) => ({
            groupId: modifier.groupId || "",
            modifierId:
              modifier.modifierId || modifier.id || modifier.name || "",
            name: modifier.name || modifier.modifierId || modifier.id || "",
            priceAdjustment: modifier.priceAdjustment ?? modifier.price ?? 0,
            quantity: modifier.quantity ?? 1,
          })),
          notes: item.notes,
        })),
        totals: {
          subtotal,
          discountAmount: order.discount ?? 0,
          taxAmount: order.tax ?? 0,
          total: order.total ?? subtotal,
          currency: order.currency || "LAK",
        },
        discount: order.discount
          ? {
              type: "fixed",
              value: order.discount,
              amount: order.discount,
            }
          : undefined,
        customerId: order.customerPubkey ? undefined : order.customer,
        customerPubkey: order.customerPubkey,
        customerName: order.customer,
        cashierPubkey: snapshot.pubkey,
        branchId,
        tableId: order.tableNumber,
        notes: order.notes,
        payments: order.paymentMethod
          ? [
              {
                id: order.paymentProof?.id || `payment-${order.id}`,
                method: paymentMethod,
                amount: order.paymentProof?.amount ?? order.total ?? subtotal,
                status: normalizePaymentStatus(
                  order.paymentProof?.isOffline
                    ? "offline_pending"
                    : order.status,
                ),
              },
            ]
          : [],
        createdAt,
        updatedAt,
        completedAt: status === "completed" ? updatedAt : undefined,
        tags: order.tags || [],
        metadata: {
          legacySource: "bnos-space",
          companyId,
          code: order.code,
          totalSats: order.totalSats,
          tip: order.tip,
          appliedPromotions: order.appliedPromotions,
          loyaltyPointsEarned: order.loyaltyPointsEarned,
          eReceiptId: order.eReceiptId,
          isOffline: order.isOffline,
          orderType: order.orderType,
          customerEmail: order.customerEmail,
          customerPhone: order.customerPhone,
          deliveryAddress: order.deliveryAddress,
          scheduledTime: order.scheduledTime,
          kitchenStatus: order.kitchenStatus,
          kitchenNotes: order.kitchenNotes,
          preparedAt: order.preparedAt,
          servedAt: order.servedAt,
          priority: order.priority,
          assignedStaff: order.assignedStaff,
          shippingInfo: order.shippingInfo,
          customFields: order.customFields,
          fulfillment: order.fulfillment,
          original: order,
        },
      };

      const orderDraft: BnosSpaceMigrationDraft = {
        table: "orders",
        dTag: order.id,
        companyId,
        branchId,
        data: orderData,
        requiresEncryption: true,
        event: {
          pubkey: snapshot.pubkey,
          created_at: snapshot.now ?? Math.floor(Date.now() / 1000),
          kind: NOSTR_KINDS.ORDER,
          tags: [
            ["d", order.id],
            ["c", companyId],
            ["company", companyId],
            ...(branchId
              ? [
                  ["b", branchId],
                  ["branch", branchId],
                ]
              : []),
            ["status", orderData.status],
            ["method", paymentMethod],
            ["amount", String(orderData.totals.total)],
            ...(order.customerPubkey ? [["p", order.customerPubkey]] : []),
            ["client", "bnos-space"],
            ["legacy", "bnos-space:v1"],
          ],
          content: JSON.stringify(orderData),
        },
      };

      const paymentAmount =
        order.paymentProof?.amount ?? order.total ?? subtotal;
      const paymentDraft: BnosSpaceMigrationDraft | null = order.paymentMethod
        ? {
            table: "payments",
            dTag: order.paymentProof?.id || `payment-${order.id}`,
            companyId,
            branchId,
            data: {
              id: order.paymentProof?.id || `payment-${order.id}`,
              orderId: order.id,
              method: paymentMethod,
              status: normalizePaymentStatus(
                order.paymentProof?.isOffline
                  ? "offline_pending"
                  : order.status,
              ),
              amount: paymentAmount,
              currency: order.currency || "LAK",
              paymentHash: order.paymentProof?.paymentHash,
              preimage: order.paymentProof?.preimage,
              paidAt: toTimestamp(order.paymentProof?.receivedAt, updatedAt),
              cashierPubkey: snapshot.pubkey,
              branchId,
              metadata: {
                legacySource: "bnos-space",
                companyId,
                totalSats: order.totalSats,
                proof: order.paymentProof,
                originalOrder: order,
              },
            },
            requiresEncryption: true,
            event: {
              pubkey: snapshot.pubkey,
              created_at: snapshot.now ?? Math.floor(Date.now() / 1000),
              kind: NOSTR_KINDS.PAYMENT,
              tags: [
                ["d", order.paymentProof?.id || `payment-${order.id}`],
                ["a", `${NOSTR_KINDS.ORDER}:${snapshot.pubkey}:${order.id}`],
                ["order", order.id],
                ["c", companyId],
                ["company", companyId],
                ...(branchId
                  ? [
                      ["b", branchId],
                      ["branch", branchId],
                    ]
                  : []),
                ["method", paymentMethod],
                ["status", normalizePaymentStatus(order.status)],
                ["amount", String(paymentAmount)],
                ["client", "bnos-space"],
                ["legacy", "bnos-space:v1"],
              ],
              content: "",
            },
          }
        : null;

      if (paymentDraft) {
        paymentDraft.event.content = JSON.stringify(paymentDraft.data);
      }

      return paymentDraft ? [orderDraft, paymentDraft] : [orderDraft];
    });
};

export const convertBnosSpacePromotions = (
  snapshot: BnosSpaceMigrationSnapshot,
): BnosSpaceMigrationDraft[] => {
  const companyId = deriveBnosSpaceCompanyId(snapshot);
  const fallbackMs = (snapshot.now ?? Math.floor(Date.now() / 1000)) * 1000;

  return (snapshot.promotions || [])
    .filter((promotion) => promotion.id)
    .map((promotion) => {
      const createdAt = toTimestamp(promotion.createdAt, fallbackMs);
      const data = {
        id: promotion.id,
        name: promotion.name || promotion.id,
        description: promotion.description,
        type: normalizePromotionType(promotion),
        value: promotionValue(promotion),
        minimumSpend: promotion.minOrderValue,
        buyQuantity: promotion.triggerQuantity,
        getQuantity: promotion.rewardQuantity,
        productIds: promotion.triggerProductIds?.length
          ? promotion.triggerProductIds
          : promotion.rewardProductIds,
        categoryIds: promotion.triggerCategoryIds,
        active: promotion.status === "active",
        maxUsage: promotion.maxUsesTotal ?? 0,
        currentUsage: promotion.usageCount ?? 0,
        validFrom: promotion.startDate
          ? toTimestamp(promotion.startDate, createdAt)
          : undefined,
        validUntil: promotion.endDate
          ? toTimestamp(promotion.endDate, createdAt)
          : undefined,
        timeRestrictions:
          promotion.daysOfWeek || promotion.startTime || promotion.endTime
            ? {
                daysOfWeek: promotion.daysOfWeek,
                startTime: promotion.startTime,
                endTime: promotion.endTime,
              }
            : undefined,
        createdAt,
        metadata: {
          legacySource: "bnos-space",
          companyId,
          status: promotion.status,
          scope: promotion.scope,
          triggerProductIds: promotion.triggerProductIds || [],
          triggerCategoryIds: promotion.triggerCategoryIds || [],
          discountType: promotion.discountType,
          tiers: promotion.tiers || [],
          rewardType: promotion.rewardType,
          rewardProductIds: promotion.rewardProductIds || [],
          minQuantity: promotion.minQuantity,
          customerTiers: promotion.customerTiers || [],
          firstOrderOnly: promotion.firstOrderOnly,
          maxItemsAffected: promotion.maxItemsAffected,
          maxUsesPerOrder: promotion.maxUsesPerOrder,
          maxUsesPerCustomer: promotion.maxUsesPerCustomer,
          stackable: promotion.stackable,
          excludePromotionIds: promotion.excludePromotionIds || [],
          priority: promotion.priority ?? 0,
          badgeText: promotion.badgeText,
          badgeColor: promotion.badgeColor,
          highlightOnPOS: promotion.highlightOnPOS,
          updatedAt: promotion.updatedAt,
          createdBy: promotion.createdBy,
          original: promotion,
        },
      };

      return {
        table: "promotions" as const,
        dTag: promotion.id,
        companyId,
        data,
        requiresEncryption: true,
        event: {
          pubkey: snapshot.pubkey,
          created_at: snapshot.now ?? Math.floor(Date.now() / 1000),
          kind: NOSTR_KINDS.PROMOTION,
          tags: [
            ["d", promotion.id],
            ["c", companyId],
            ["company", companyId],
            ["type", data.type],
            ["status", data.active ? "active" : promotion.status || "inactive"],
            ["name", data.name],
            ["client", "bnos-space"],
            ["legacy", "bnos-space:v1"],
          ],
          content: JSON.stringify(data),
        },
      };
    });
};

export const convertBnosSpaceStockAdjustments = (
  snapshot: BnosSpaceMigrationSnapshot,
): BnosSpaceMigrationDraft[] => {
  const companyId = deriveBnosSpaceCompanyId(snapshot);
  const fallbackMs = (snapshot.now ?? Math.floor(Date.now() / 1000)) * 1000;

  return (snapshot.stockAdjustments || [])
    .filter((adjustment) => adjustment.id && adjustment.productId)
    .map((adjustment) => {
      const quantity =
        adjustment.adjustment ??
        (adjustment.newStock ?? 0) - (adjustment.previousStock ?? 0);
      const branchId =
        adjustment.branchId || snapshot.currentBranchId || undefined;
      const data = {
        id: adjustment.id,
        type: quantity >= 0 ? "increase" : "decrease",
        reason: normalizeAdjustmentReason(adjustment.reason),
        productId: adjustment.productId,
        quantity,
        previousStock: adjustment.previousStock ?? 0,
        newStock:
          adjustment.newStock ??
          Math.max(0, (adjustment.previousStock ?? 0) + quantity),
        referenceType: "manual",
        notes: adjustment.notes,
        branchId,
        performedBy: adjustment.staffId || snapshot.pubkey,
        createdAt: toTimestamp(adjustment.createdAt, fallbackMs),
        metadata: {
          legacySource: "bnos-space",
          companyId,
          legacyReason: adjustment.reason,
          staffId: adjustment.staffId,
          nostrEventId: adjustment.nostrEventId,
          synced: adjustment.synced,
          original: adjustment,
        },
      };

      return {
        table: "stockAdjustments" as const,
        dTag: adjustment.id,
        companyId,
        branchId,
        data,
        requiresEncryption: true,
        event: {
          pubkey: snapshot.pubkey,
          created_at: snapshot.now ?? Math.floor(Date.now() / 1000),
          kind: NOSTR_KINDS.STOCK_ADJUSTMENT,
          tags: [
            ["d", adjustment.id],
            ["c", companyId],
            ["company", companyId],
            ...(branchId
              ? [
                  ["b", branchId],
                  ["branch", branchId],
                ]
              : []),
            ["product", adjustment.productId],
            ["type", data.type],
            ["reason", data.reason],
            ["client", "bnos-space"],
            ["legacy", "bnos-space:v1"],
          ],
          content: JSON.stringify(data),
        },
      };
    });
};

export const convertBnosSpaceStaff = (
  snapshot: BnosSpaceMigrationSnapshot,
): BnosSpaceMigrationDraft[] => {
  const companyId = deriveBnosSpaceCompanyId(snapshot);
  const fallbackMs = (snapshot.now ?? Math.floor(Date.now() / 1000)) * 1000;

  return (snapshot.staff || [])
    .filter((staff) => staff.id && staff.name)
    .map((staff) => {
      const branchIds = [
        ...new Set(
          [
            ...(staff.branchIds || []),
            ...(staff.branchId ? [staff.branchId] : []),
          ].filter(Boolean),
        ),
      ];
      const createdAt = toTimestamp(staff.createdAt, fallbackMs);
      const status =
        staff.deletedAt || staff.revokedAt
          ? "terminated"
          : staff.isActive === false
            ? "inactive"
            : "active";
      const data = {
        id: staff.id,
        name: staff.name,
        displayName: staff.name,
        email: staff.email,
        phone: staff.phone,
        avatar: staff.avatar,
        pubkey: staff.pubkeyHex || snapshot.pubkey,
        npub: staff.npub,
        companyId,
        companyName:
          firstString(
            snapshot.settings?.general?.storeName,
            snapshot.settings?.companyName,
            snapshot.shopConfig?.name,
          ) || companyId,
        companyCode: companyId,
        role: normalizeStaffRole(staff.role),
        customPermissions: staffPermissionStrings(staff.permissions),
        branchIds,
        status,
        employeeCode: staff.id,
        pinHash: staff.pin ? "__migrated_encrypted__" : undefined,
        createdAt,
        updatedAt: toTimestamp(staff.updatedAt, createdAt),
        metadata: {
          legacySource: "bnos-space",
          companyId,
          authMethod: staff.authMethod,
          permissionGrantId: staff.permissionGrantId,
          grantedBy: staff.grantedBy,
          grantedAt: staff.grantedAt,
          expiresAt: staff.expiresAt,
          revokedAt: staff.revokedAt,
          revocationReason: staff.revocationReason,
          failedLoginAttempts: staff.failedLoginAttempts,
          lockedUntil: staff.lockedUntil,
          mustChangePassword: staff.mustChangePassword,
          lastLoginAt: staff.lastLoginAt,
          deletedAt: staff.deletedAt,
          nostrEventId: staff.nostrEventId,
          synced: staff.synced,
          original: staff,
        },
      };

      return {
        table: "staff" as const,
        dTag: staff.id,
        companyId,
        branchId: branchIds[0],
        data,
        requiresEncryption: true,
        event: {
          pubkey: snapshot.pubkey,
          created_at: snapshot.now ?? Math.floor(Date.now() / 1000),
          kind: NOSTR_KINDS.STAFF_MEMBER,
          tags: [
            ["d", staff.id],
            ["c", companyId],
            ["company", companyId],
            ["role", data.role],
            ["status", status],
            ...(staff.pubkeyHex ? [["p", staff.pubkeyHex]] : []),
            ...branchIds.flatMap((branchId) => [
              ["b", branchId],
              ["branch", branchId],
            ]),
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

export const createBnosSpaceCatalogMigrationDrafts = (
  snapshot: BnosSpaceMigrationSnapshot,
) => [
  ...convertBnosSpaceCategories(snapshot),
  ...convertBnosSpaceUnits(snapshot),
  ...convertBnosSpaceProducts(snapshot),
];

export const createBnosSpaceCustomerMigrationDrafts = (
  snapshot: BnosSpaceMigrationSnapshot,
) => convertBnosSpaceCustomers(snapshot);

export const createBnosSpaceOrderMigrationDrafts = (
  snapshot: BnosSpaceMigrationSnapshot,
) => convertBnosSpaceOrders(snapshot);

export const createBnosSpacePromotionMigrationDrafts = (
  snapshot: BnosSpaceMigrationSnapshot,
) => convertBnosSpacePromotions(snapshot);

export const createBnosSpaceInventoryMigrationDrafts = (
  snapshot: BnosSpaceMigrationSnapshot,
) => convertBnosSpaceStockAdjustments(snapshot);

export const createBnosSpaceStaffMigrationDrafts = (
  snapshot: BnosSpaceMigrationSnapshot,
) => convertBnosSpaceStaff(snapshot);
