import type {
  GloCustomer,
  GloOrder,
  GloOrderLine,
  GloOrganization,
  GloProduct,
} from "./model.js";

type UnknownRecord = Record<string, unknown>;

const stringValue = (value: unknown) =>
  typeof value === "string" && value.length > 0 ? value : undefined;

const numberValue = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) ? value : undefined;

const booleanValue = (value: unknown) =>
  typeof value === "boolean" ? value : undefined;

const stringArray = (value: unknown) =>
  Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : undefined;

export const mapLegacyOrganizationData = (
  source: UnknownRecord,
): GloOrganization => ({
  name:
    stringValue(source.name) ??
    stringValue(source.companyName) ??
    stringValue(source.storeName) ??
    "Unnamed organization",
  legalName: stringValue(source.legalName),
  code: stringValue(source.code),
  email:
    stringValue(source.email) ??
    stringValue(source.companyEmail) ??
    stringValue(source.storeEmail),
  phone:
    stringValue(source.phone) ??
    stringValue(source.companyPhone) ??
    stringValue(source.storePhone),
  address:
    stringValue(source.address) ??
    stringValue(source.companyAddress) ??
    stringValue(source.storeAddress),
  taxId: stringValue(source.taxId) ?? stringValue(source.taxNumber),
  currency:
    stringValue(source.currency) ?? stringValue(source.defaultCurrency),
  timezone: stringValue(source.timezone),
  language:
    stringValue(source.language) ?? stringValue(source.defaultLanguage),
  status:
    source.status === "inactive"
      ? "inactive"
      : source.status === "active"
        ? "active"
        : undefined,
});

export const mapLegacyProductData = (source: UnknownRecord): GloProduct => {
  const legacyImages = stringArray(source.images);
  const image = stringValue(source.image);
  return {
    name: stringValue(source.name) ?? "Unnamed product",
    sku: stringValue(source.sku),
    barcode: stringValue(source.barcode),
    description: stringValue(source.description),
    categoryId: stringValue(source.categoryId),
    unitId: stringValue(source.unitId),
    price: numberValue(source.price),
    cost: numberValue(source.cost) ?? numberValue(source.costPrice),
    currency: stringValue(source.currency),
    images: legacyImages ?? (image ? [image] : undefined),
    tags: stringArray(source.tags),
    taxable: booleanValue(source.taxable),
    taxRate: numberValue(source.taxRate),
    trackInventory:
      booleanValue(source.trackInventory) ?? booleanValue(source.trackStock),
    status:
      source.status === "inactive"
        ? "inactive"
        : source.status === "active"
          ? "active"
          : undefined,
  };
};

const mapLegacyOrderLine = (
  source: UnknownRecord,
  index: number,
): GloOrderLine => {
  const product =
    source.product && typeof source.product === "object"
      ? (source.product as UnknownRecord)
      : {};
  const quantity = numberValue(source.quantity) ?? 0;
  const unitPrice =
    numberValue(source.unitPrice) ?? numberValue(source.price) ?? 0;
  return {
    id: stringValue(source.id) ?? `line-${index + 1}`,
    productId:
      stringValue(source.productId) ?? stringValue(product.id),
    name:
      stringValue(source.name) ??
      stringValue(product.name) ??
      "Unnamed item",
    sku: stringValue(source.sku) ?? stringValue(product.sku),
    quantity,
    unitPrice,
    discount: numberValue(source.discount),
    tax: numberValue(source.tax),
    total: numberValue(source.total) ?? quantity * unitPrice,
    notes: stringValue(source.notes),
  };
};

export const mapLegacyOrderData = (
  source: UnknownRecord,
  fallbackOccurredAt = new Date(0).toISOString(),
): GloOrder => {
  const items = Array.isArray(source.lines)
    ? source.lines
    : Array.isArray(source.items)
      ? source.items
      : [];
  const lines = items
    .filter((item): item is UnknownRecord => !!item && typeof item === "object")
    .map(mapLegacyOrderLine);
  const calculatedSubtotal = lines.reduce((sum, line) => sum + line.total, 0);
  const occurredAt =
    stringValue(source.occurredAt) ??
    stringValue(source.date) ??
    stringValue(source.createdAt) ??
    fallbackOccurredAt;

  return {
    number:
      stringValue(source.number) ??
      stringValue(source.code) ??
      (typeof source.orderNumber === "number"
        ? String(source.orderNumber)
        : undefined),
    customerId:
      stringValue(source.customerId) ?? stringValue(source.customer),
    status: stringValue(source.status) ?? "unknown",
    currency: stringValue(source.currency) ?? "UNKNOWN",
    lines,
    subtotal: numberValue(source.subtotal) ?? calculatedSubtotal,
    discount: numberValue(source.discount),
    tax: numberValue(source.tax),
    tip: numberValue(source.tip),
    total: numberValue(source.total) ?? calculatedSubtotal,
    paymentStatus: stringValue(source.paymentStatus),
    fulfillmentType:
      stringValue(source.fulfillmentType) ?? stringValue(source.orderType),
    notes: stringValue(source.notes),
    occurredAt,
  };
};

export const mapLegacyCustomerData = (
  source: UnknownRecord,
): GloCustomer => ({
  name: stringValue(source.name),
  nostrPubkey: stringValue(source.nostrPubkey),
  email: stringValue(source.email),
  phone: stringValue(source.phone),
  address: stringValue(source.address),
  notes: stringValue(source.notes),
  tags: stringArray(source.tags),
  status:
    source.status === "inactive"
      ? "inactive"
      : source.status === "active"
        ? "active"
        : undefined,
});
