# Legacy BNOS to GLO Migration

## Migration policy

Migration is gradual and reversible. Do not rewrite or delete existing relay
events. Clients move one domain at a time through four modes:

| Mode | Read | Write |
| --- | --- | --- |
| `legacy` | legacy | legacy |
| `shadow` | legacy, compare GLO | legacy + GLO |
| `prefer-glo` | GLO, fallback legacy | GLO + legacy |
| `glo` | GLO | GLO |

Use a per-organization, per-domain feature flag. A global switch is too risky
for offline clients and organizations with old installations.

## Initial domain order

1. categories and units;
2. products;
3. organizations and locations;
4. customers;
5. orders and payments;
6. staff and authorization projections;
7. enterprise subscriptions, invoices, payments, and usage;
8. remaining inventory, accounting, restaurant, and project objects.

Reference data goes first because it is easy to compare. Financial and access
records move only after identity, encryption, and conflict tests pass.

## Kind mapping

The package includes mappings for the first migration domains:

| Legacy kind | Legacy name | GLO type |
| ---: | --- | --- |
| `30078` | store settings | `organization` |
| `30079` | store profile | `organization` |
| `30100` | product | `catalog.product` |
| `30101` | category | `catalog.category` |
| `30102` | unit | `catalog.unit` |
| `30103` | modifier group | `catalog.modifier-group` |
| `30200` | order | `commerce.order` |
| `30201` | payment | `commerce.payment` |
| `30202` | refund | `commerce.refund` |
| `30300` | customer | `crm.customer` |
| `30400` | stock adjustment | `inventory.adjustment` |
| `30500` | staff member | `identity.staff` |
| `30600` | branch | `location` |
| `30960`–`30965` | platform billing | `subscription.*` |

Unmapped kinds are not discarded. Pass an explicit reverse-domain type while
the canonical type is being designed.

## Field mapping rules

Apply these rules before adding object-specific transformations:

| Legacy field/tag | GLO target |
| --- | --- |
| `d` tag or `id` | `id` |
| `c`, `company`, `companyId` | `scope.organizationId` |
| `b`, `branch`, `branchId` | `scope.locationId` |
| author pubkey | signed event author; optionally `scope.ownerPubkey` |
| `costPrice` | product `cost` |
| `trackStock` | product `trackInventory` |
| order `items` | order `lines` |
| order `date` | order `occurredAt` |
| unknown fields | reverse-domain `extensions` or retained migration payload |

Money fields remain numbers during compatibility conversion. Before declaring
a domain fully GLO, document whether values use major currency units or minor
units and apply one representation consistently. Never silently convert
historic values without recording the source convention.

## Dual-write example

```ts
import {
  convertLegacyEventToGlo,
  createGloEventTemplate,
  createGloObject,
} from "@bitos/bnos-core/glo";

async function saveProduct(product: Product) {
  const legacyTemplate = buildLegacyProductEvent(product);

  const object = createGloObject({
    type: "catalog.product",
    id: product.id,
    scope: {
      organizationId: product.companyId,
      locationId: product.branchId,
    },
    visibility: "organization",
    data: {
      name: product.name,
      sku: product.sku,
      price: product.price,
      cost: product.costPrice,
      trackInventory: product.trackStock,
      status: product.status,
    },
    extensions: {
      "space.bnos.legacy": {
        sourceVersion: 1,
      },
    },
  });

  const gloTemplate = createGloEventTemplate(object, {
    client: "bnos-space",
  });

  await queueAtomically([legacyTemplate, gloTemplate]);
}
```

Both events must enter the local pending queue in one transaction. Partial
relay publish is retried independently and does not roll back the local save.

## Backfill

For each organization and kind:

1. query legacy events using existing author and scope filters;
2. resolve the current event per legacy address;
3. decrypt with the existing company-key implementation;
4. convert to GLO and apply domain field normalization;
5. sign with an authorized key;
6. publish and record legacy-event-ID to GLO-event-ID provenance;
7. query GLO again and compare counts plus canonical hashes;
8. mark the domain `prefer-glo` only after the comparison succeeds.

The generic `convertLegacyEventToGlo` helper preserves content and provenance
but does not perform domain field renaming. Use it for safe backfill first,
then introduce canonical projections with explicit tests.

## Reader deduplication

During dual-read, deduplicate in this order:

1. exact provenance link from the GLO legacy extension;
2. same mapped type, logical ID, organization, and author;
3. prefer a valid GLO record;
4. fallback to the latest valid legacy record.

Do not use display name, SKU, or order number alone as identity.

## Release gates

A domain can enter `glo` mode only when:

- new, update, delete, offline retry, and bootstrap tests pass;
- Vue/Nuxt and Svelte parse the same fixture;
- organization and location relay filters return no cross-tenant data;
- unauthorized authors are rejected;
- encrypted content never appears in plaintext logs or relay fixtures;
- migration is idempotent;
- old clients continue to work through the agreed compatibility window;
- a rollback to `prefer-glo` is tested.

## Immediate application changes

The four clients now expose `@bitos/bnos-core/glo` through their local shared entry
points:

- Nuxt: `~/types/glo`
- Svelte: `$lib`
- Core: `@bitos/bnos-core/glo`

Existing `nostr-kinds` imports are intentionally unchanged. New features use
GLO immediately; existing domains migrate with the modes above.
