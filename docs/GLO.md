# GLO in @bitos/bnos-core

Framework-neutral Global Object Model (GLO) types and Nostr wire helpers for
BNOS, BitDigo, and compatible open-source clients.

GLO separates a stable business envelope from application storage models.
Known objects retain their domain kind from the central BNOS registry and use
the same versioned JSON envelope and namespaced tags. NIP-78 kind `30078` is
only the fallback for extension types that do not yet have a registered
mapping. Deployed formats remain available through the legacy adapter.

## Install

```bash
npm install @bitos/bnos-core
```

The package has no runtime dependencies and works in browser, Node, Vue/Nuxt,
and Svelte applications.

Machine-readable interoperability assets are exported as:

- `@bitos/bnos-core/glo/schema/glo-object.json`
- `@bitos/bnos-core/glo/fixtures/product.json`

## Create an object event

```ts
import {
  createGloEventTemplate,
  createGloObject,
  type GloProduct,
} from "@bitos/bnos-core/glo";

const product = createGloObject<GloProduct, "catalog.product">({
  type: "catalog.product",
  id: "coffee-001",
  scope: {
    organizationId: "org-001",
    locationId: "vientiane-01",
  },
  visibility: "organization",
  data: {
    name: "Coffee",
    sku: "COF-001",
    price: 35_000,
    currency: "LAK",
    trackInventory: true,
    status: "active",
  },
});

const template = createGloEventTemplate(product, {
  client: "bnos-space",
  summary: "Coffee product",
});

// Sign `template` with the user's Nostr signer, then publish it.
```

## Query and parse

```ts
import { createGloFilter, parseGloEvent } from "@bitos/bnos-core/glo";

const filter = createGloFilter({
  types: ["catalog.product"],
  organizationId: "org-001",
});

const parsed = parseGloEvent(event);
console.log(parsed.object.type, parsed.object.data);
```

The filter uses `#l` for the object type and `#t` for scope. Distinct tag keys
make type and scope conditions an AND at the relay. If organization and
location are both supplied, GLO queries a composite scope topic.

## Wire format

Each object is an addressable event:

```json
{
  "kind": 30100,
  "tags": [
    ["d", "org.bitos.glo:v1:catalog.product:coffee-001"],
    ["L", "org.bitos.glo"],
    ["l", "catalog.product", "org.bitos.glo"],
    ["t", "glo:type:catalog.product"],
    ["organization", "org-001"],
    ["t", "glo:organization:org-001"],
    ["location", "vientiane-01"],
    ["t", "glo:location:vientiane-01"],
    ["t", "glo:scope:org-001:vientiane-01"],
    ["glo-version", "1"],
    ["visibility", "organization"],
    ["client", "bnos-space"]
  ],
  "content": "{\"spec\":\"org.bitos.glo\",\"version\":1,\"type\":\"catalog.product\",\"id\":\"coffee-001\",\"scope\":{\"organizationId\":\"org-001\",\"locationId\":\"vientiane-01\"},\"visibility\":\"organization\",\"data\":{\"name\":\"Coffee\"}}"
}
```

The address is:

```text
30100:<author-pubkey>:org.bitos.glo:v1:catalog.product:coffee-001
```

Object type and ID segments permit letters, numbers, `.`, `_`, `~`, and `-`.

## Extension fields

Canonical fields stay small. Application-specific data belongs under a
reverse-domain extension key:

```ts
const object = createGloObject({
  type: "catalog.product",
  id: "coffee-001",
  scope: { organizationId: "org-001" },
  visibility: "organization",
  data: { name: "Coffee" },
  extensions: {
    "space.bnos.pos": {
      kitchenPrinterRoute: "bar",
    },
  },
});
```

Do not add vendor-only fields to the shared model until at least two clients
need the same semantics.

## Legacy conversion

```ts
import { convertLegacyEventToGlo } from "@bitos/bnos-core/glo/legacy";

const { object, template } = convertLegacyEventToGlo(legacyUnsignedEvent, {
  client: "bdgo-os",
});
```

The converter:

- maps deployed custom kinds to a GLO type;
- reads legacy `d`, company, and branch tags;
- preserves the entire legacy JSON payload;
- records the legacy kind and identifier in extensions;
- keeps the original `created_at` for deterministic migration.

Unknown kinds require an explicit `type`. Conversion creates an unsigned
template; it never publishes or signs automatically.

For canonical field names, use the explicit data mappers before creating the
final object:

```ts
import {
  mapLegacyOrderData,
  mapLegacyProductData,
} from "@bitos/bnos-core/glo/adapters";

const productData = mapLegacyProductData(legacyProduct);
const orderData = mapLegacyOrderData(legacyOrder);
```

## Visibility and encryption

`public`, `organization`, and `private` are visibility classifications. They
describe intended handling and authorization; they do **not** encrypt an event.
The current GLO template helper serializes plaintext JSON and rejects an object
that declares `encryption`. This prevents a misleading `encrypted` tag from
being published next to readable data.

Use `public` only for data that is safe for any relay and observer to read.
For confidential data, encrypt a payload before publishing it through a
dedicated ciphertext adapter; decrypt it before calling `parseGloEvent`.
NIP-44 is the preferred encrypted-payload format. For person-to-person Nostr
messages, use the NIP-17/NIP-59 message flow rather than a new NIP-04 design.
The exact GLO ciphertext envelope and organization key-distribution protocol
are intentionally not implemented in v1. See [SECURITY.md](./SECURITY.md) for
the mandatory contract and metadata-leakage rules.

## Stability

GLO v1 readers:

- reject a mismatched `d` tag and envelope identity;
- reject missing namespaced labels;
- retain unknown `data` and `extensions` fields;
- treat the Nostr author plus kind and `d` tag as the global object address.

The current release is `0.x`. New optional object types and fields are
backward-compatible. Changing identity, tag meaning, or existing field
semantics requires a new GLO version.

## License

MIT
