import assert from "node:assert/strict";
import test from "node:test";

import {
  GLO_KINDS,
  convertLegacyEventToGlo,
  createGloEventTemplate,
  createGloFilter,
  createGloObject,
  getEventLifecycle,
  mapLegacyOrderData,
  mapLegacyProductData,
  parseGloEvent,
} from "../dist/glo/index.js";

test("creates and parses a canonical GLO product event", () => {
  const object = createGloObject({
    type: "catalog.product",
    id: "coffee-001",
    scope: { organizationId: "acme", locationId: "main" },
    visibility: "organization",
    data: { name: "Coffee", price: 3, currency: "USD" },
  });
  const template = createGloEventTemplate(object, {
    createdAt: 1_700_000_000,
    client: "bnos-space",
  });
  const parsed = parseGloEvent({
    ...template,
    pubkey: "a".repeat(64),
  });

  assert.equal(template.kind, GLO_KINDS.CATALOG_PRODUCT);
  assert.equal(parsed.object.type, "catalog.product");
  assert.match(parsed.address, /^30100:/);
});

test("builds indexed topic filters", () => {
  assert.deepEqual(
    createGloFilter({
      types: ["catalog.product"],
      organizationId: "acme",
    }),
    {
      kinds: [30100],
      "#l": ["catalog.product"],
      "#t": ["glo:organization:acme"],
    },
  );
});

test("uses registered BNOS kinds for shifts and cash events", () => {
  const shift = createGloObject({
    type: "shift",
    id: "shift-001",
    scope: { organizationId: "acme", locationId: "main" },
    visibility: "organization",
    data: {
      number: "SFT-001",
      status: "active",
      openedAt: "2026-08-02T00:00:00.000Z",
    },
  });
  const cashEvent = createGloObject({
    type: "cash-event",
    id: "cash-001",
    scope: { organizationId: "acme", locationId: "main" },
    visibility: "organization",
    data: {
      shiftId: "shift-001",
      type: "cash_in",
      amount: 100,
      occurredAt: "2026-08-02T00:00:00.000Z",
    },
  });

  const shiftEvent = createGloEventTemplate(shift);
  const cashEventTemplate = createGloEventTemplate(cashEvent);

  assert.equal(shiftEvent.kind, GLO_KINDS.SHIFT);
  assert.equal(cashEventTemplate.kind, GLO_KINDS.CASH_EVENT);
  assert.equal(parseGloEvent({ ...shiftEvent, pubkey: "a".repeat(64) }).object.type, "shift");
  assert.deepEqual(
    createGloFilter({ types: ["shift", "cash-event"], organizationId: "acme" }).kinds,
    [GLO_KINDS.SHIFT, GLO_KINDS.CASH_EVENT],
  );
});

test("does not label plaintext GLO JSON as encrypted", () => {
  const object = createGloObject({
    type: "commerce.order",
    id: "order-001",
    scope: { organizationId: "acme" },
    visibility: "organization",
    data: { total: 35_000 },
    encryption: { encrypted: true, scheme: "nip44-v2" },
  });

  assert.throws(
    () => createGloEventTemplate(object),
    /serializes plaintext GLO JSON/,
  );
});

test("rejects a tenant tag that disagrees with the signed envelope", () => {
  const object = createGloObject({
    type: "catalog.product",
    id: "coffee-001",
    scope: { organizationId: "acme" },
    visibility: "organization",
    data: { name: "Coffee" },
  });
  const template = createGloEventTemplate(object, { createdAt: 1 });
  const organizationTag = template.tags.find(
    (tag) => tag[0] === "organization",
  );
  organizationTag[1] = "other-tenant";

  assert.throws(
    () =>
      parseGloEvent({
        ...template,
        pubkey: "a".repeat(64),
      }),
    /scope tags/,
  );
});

test("converts a deployed legacy event without losing its content", () => {
  const result = convertLegacyEventToGlo({
    pubkey: "b".repeat(64),
    created_at: 1_700_000_000,
    kind: 30100,
    tags: [
      ["d", "product-1"],
      ["c", "company-1"],
    ],
    content: JSON.stringify({ name: "Tea", customField: true }),
  });

  assert.equal(result.object.type, "catalog.product");
  assert.equal(result.object.scope.organizationId, "company-1");
  assert.deepEqual(result.object.data, { name: "Tea", customField: true });
});

test("implements NIP-01 lifecycle ranges", () => {
  assert.equal(getEventLifecycle(1), "regular");
  assert.equal(getEventLifecycle(10_002), "replaceable");
  assert.equal(getEventLifecycle(22_242), "ephemeral");
  assert.equal(getEventLifecycle(30_078), "addressable");
});

test("normalizes legacy product and order field names", () => {
  assert.deepEqual(
    mapLegacyProductData({
      name: "Coffee",
      costPrice: 2,
      image: "https://example.com/coffee.png",
      trackStock: true,
    }),
    {
      name: "Coffee",
      sku: undefined,
      barcode: undefined,
      description: undefined,
      categoryId: undefined,
      unitId: undefined,
      price: undefined,
      cost: 2,
      currency: undefined,
      images: ["https://example.com/coffee.png"],
      tags: undefined,
      taxable: undefined,
      taxRate: undefined,
      trackInventory: true,
      status: undefined,
    },
  );

  const order = mapLegacyOrderData({
    code: "ORD-1",
    currency: "LAK",
    items: [
      {
        productId: "coffee-001",
        product: { name: "Coffee" },
        quantity: 2,
        price: 35_000,
      },
    ],
    date: "2026-07-27T00:00:00.000Z",
  });
  assert.equal(order.number, "ORD-1");
  assert.equal(order.lines[0]?.unitPrice, 35_000);
  assert.equal(order.total, 70_000);
});
