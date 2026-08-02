import type {
  GloEncryption,
  GloExtensions,
  GloVisibility,
} from "./types.js";

export const GLO_SPEC = "org.bitos.glo" as const;
export const GLO_VERSION = 1 as const;

export const GLO_OBJECT_TYPES = [
  "organization",
  "location",
  "catalog.category",
  "catalog.unit",
  "catalog.product",
  "catalog.modifier-group",
  "commerce.order",
  "commerce.payment",
  "commerce.refund",
  "crm.customer",
  "identity.staff",
  "shift",
  "cash-event",
  "inventory.adjustment",
  "subscription.plan",
  "subscription.subscription",
  "subscription.invoice",
  "subscription.payment",
  "subscription.usage",
  "subscription.provider",
] as const;

export type KnownGloObjectType = (typeof GLO_OBJECT_TYPES)[number];
export type GloObjectType = KnownGloObjectType | (string & {});

export type GloScope = {
  organizationId?: string;
  locationId?: string;
  ownerPubkey?: string;
};

export type GloObject<TData = Record<string, unknown>, TType extends string = string> = {
  spec: typeof GLO_SPEC;
  version: typeof GLO_VERSION;
  type: TType;
  id: string;
  scope: GloScope;
  visibility: GloVisibility;
  data: TData;
  extensions?: GloExtensions;
  encryption?: GloEncryption;
};

export type GloObjectInput<
  TData,
  TType extends string = GloObjectType,
> = Omit<GloObject<TData, TType>, "spec" | "version">;

export type GloOrganization = {
  name: string;
  legalName?: string;
  code?: string;
  email?: string;
  phone?: string;
  address?: string;
  taxId?: string;
  currency?: string;
  timezone?: string;
  language?: string;
  status?: "active" | "inactive";
};

export type GloLocation = {
  name: string;
  code?: string;
  address?: string;
  email?: string;
  phone?: string;
  timezone?: string;
  status?: "active" | "inactive";
};

export type GloCategory = {
  name: string;
  description?: string;
  parentId?: string;
  image?: string;
  sortOrder?: number;
  status?: "active" | "inactive";
};

export type GloUnit = {
  name: string;
  symbol: string;
  precision?: number;
};

export type GloProduct = {
  name: string;
  sku?: string;
  barcode?: string;
  description?: string;
  categoryId?: string;
  unitId?: string;
  price?: number;
  cost?: number;
  currency?: string;
  images?: string[];
  tags?: string[];
  taxable?: boolean;
  taxRate?: number;
  trackInventory?: boolean;
  status?: "active" | "inactive";
};

export type GloOrderLine = {
  id: string;
  productId?: string;
  name: string;
  sku?: string;
  quantity: number;
  unitPrice: number;
  discount?: number;
  tax?: number;
  total: number;
  notes?: string;
  extensions?: GloExtensions;
};

export type GloOrder = {
  number?: string;
  customerId?: string;
  status: string;
  currency: string;
  lines: GloOrderLine[];
  subtotal: number;
  discount?: number;
  tax?: number;
  tip?: number;
  total: number;
  paymentStatus?: string;
  fulfillmentType?: string;
  notes?: string;
  occurredAt: string;
};

export type GloPayment = {
  orderId?: string;
  invoiceId?: string;
  amount: number;
  currency: string;
  method: string;
  status: string;
  reference?: string;
  paidAt?: string;
};

export type GloShift = {
  number?: string;
  staffId?: string;
  staffName?: string;
  branchId?: string;
  status: string;
  openedAt: string;
  closedAt?: string;
  openingCash?: number;
  closingCash?: number;
  expectedCash?: number;
  totalSales?: number;
  totalOrders?: number;
  totalRefunds?: number;
  totalRefundAmount?: number;
  cashSales?: number;
  cardSales?: number;
  lightningSales?: number;
  qrSales?: number;
  otherSales?: number;
  totalCashIn?: number;
  totalCashOut?: number;
  difference?: number;
  varianceNote?: string;
  currency?: string;
};

export type GloCashEvent = {
  shiftId?: string;
  staffId?: string;
  type: string;
  amount: number;
  currency?: string;
  reason?: string;
  approvedBy?: string;
  occurredAt: string;
};

export type GloCustomer = {
  name?: string;
  nostrPubkey?: string;
  email?: string;
  phone?: string;
  address?: string;
  notes?: string;
  tags?: string[];
  status?: "active" | "inactive";
};

export type GloSubscription = {
  organizationId: string;
  planId: string;
  status: string;
  startsAt: string;
  endsAt?: string;
  renewsAt?: string;
  seats?: number;
};

export type GloDataByType = {
  organization: GloOrganization;
  location: GloLocation;
  "catalog.category": GloCategory;
  "catalog.unit": GloUnit;
  "catalog.product": GloProduct;
  "commerce.order": GloOrder;
  "commerce.payment": GloPayment;
  "shift": GloShift;
  "cash-event": GloCashEvent;
  "crm.customer": GloCustomer;
  "subscription.subscription": GloSubscription;
};

export type GloObjectFor<TType extends keyof GloDataByType> = GloObject<
  GloDataByType[TType],
  TType
>;

export const createGloObject = <
  TData,
  TType extends string = GloObjectType,
>(
  input: GloObjectInput<TData, TType>,
): GloObject<TData, TType> => ({
  spec: GLO_SPEC,
  version: GLO_VERSION,
  ...input,
});

export const isGloObject = (value: unknown): value is GloObject<unknown> => {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<GloObject<unknown>>;
  return (
    candidate.spec === GLO_SPEC &&
    candidate.version === GLO_VERSION &&
    typeof candidate.type === "string" &&
    candidate.type.length > 0 &&
    typeof candidate.id === "string" &&
    candidate.id.length > 0 &&
    !!candidate.scope &&
    typeof candidate.scope === "object" &&
    (candidate.visibility === "public" ||
      candidate.visibility === "organization" ||
      candidate.visibility === "private") &&
    "data" in candidate
  );
};
