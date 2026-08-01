# GLO Architecture

## Decision

All new shared business data in `bdgo-os`, `bnos-space`, `bdgo-svelte`, and
`bnos-svelte` uses `@bitos/bnos-core/glo` as its wire contract.

The Global Object Model is a protocol boundary, not an application database
model. Each app may use Vue, Svelte, Dexie, SQLite, Tauri, or another local
store, but it must translate persisted records to the same GLO envelope before
signing and publishing.

```text
domain UI / services
        |
        v
local application model
        |
        v
@bitos/bnos-core/glo object + tags
        |
        v
signer -> Nostr relay -> parser
        |
        v
local application model
```

## Kind strategy

The deployed applications assigned domain meanings throughout
`30000–39999`. That range is globally addressable, but a number in the range is
not automatically a globally standardized meaning. Some deployed values now
overlap meanings listed by the Nostr NIPs registry, including values in the
customer/membership and inventory ranges.

GLO does not assign every object to one carrier kind. Known object types use
the central BNOS domain kind, while the envelope supplies stable field
semantics across clients:

| Object | Kind | Lifecycle |
| --- | ---: | --- |
| User profile | `0` | replaceable |
| Deletion request | `5` | regular |
| Organization settings | `30078` | addressable |
| Catalog product | `30100` | addressable |
| Order | `30200` | addressable under the deployed compatibility model |
| Customer | `30300` | addressable |
| Location | `30600` | addressable |
| Unknown extension type | `30078` | addressable fallback |

Kind `30078` remains application-specific data under NIP-78. It is not the
default for known BNOS entities. `GLO_KIND_BY_TYPE` is the authoritative
mapping used by builders, parsers, filters, references, and deletions.

The deployed `30000–39999` business kinds are addressable. Future immutable
ledger/history events must receive regular kinds after review against the
Nostr Registry of Kinds; they must not be placed in an addressable range merely
to keep domain numbers visually grouped.

## Identity

Object identity is immutable:

```text
type + object id + author pubkey
```

It becomes the Nostr address:

```text
<mapped-kind>:<pubkey>:org.bitos.glo:v1:<type>:<id>
```

Organization and location are scope, not identity. Moving a product between
locations does not create a different product unless the application
intentionally uses a different object ID.

For organizations that need multiple authors to update one logical object,
the authorization layer decides which authors are valid. Clients must not
merge equal IDs from unrelated authors without verifying organization grants.

## Envelope

Every plaintext object has these fields:

| Field | Meaning |
| --- | --- |
| `spec` | Always `org.bitos.glo` |
| `version` | Envelope version, currently `1` |
| `type` | Namespaced domain type such as `catalog.product` |
| `id` | Stable ID inside the type |
| `scope` | Organization, location, and/or owner |
| `visibility` | `public`, `organization`, or `private` |
| `data` | Canonical domain payload |
| `extensions` | Optional vendor-specific payloads |
| `encryption` | Optional cipher metadata |

Nostr `created_at` is the wire revision timestamp. Domain dates such as
`occurredAt`, `paidAt`, or subscription boundaries stay in `data`.

## Tag rules

| Tag | Purpose |
| --- | --- |
| `d` | Versioned object identifier |
| `L` | Label namespace `org.bitos.glo` |
| `l` | Object type within the GLO label namespace |
| `t` | Indexed type and scope topics |
| `organization` | Human-readable organization scope |
| `location` | Human-readable location scope |
| `p` | Owner/subject pubkey where relevant |
| `visibility` | Public, organization, or private |
| `client` | Producing client |
| `alt` | Human-readable event summary |

Multi-letter scope tags are descriptive. Indexed lookup uses `l` and `t`
because NIP-01 only requires relays to index single-letter tags.

## Conflict and deletion rules

For the same GLO address:

1. higher `created_at` wins;
2. when timestamps tie, lexicographically lower event ID wins, matching
   NIP-01 relay ordering;
3. an authorized NIP-09 deletion that references the object address hides
   matching revisions at or before the deletion;
4. import is idempotent by event ID;
5. clients retain the raw signed event for audit and reprocessing.

Deletion is a request and may not erase relay copies. User interfaces should
treat an accepted authorized deletion as a tombstone.

## Visibility and confidential data

`visibility` is a classification, not a confidentiality control. `public`
events may be plaintext; `organization` and `private` require authorization
rules in the application, and require actual encryption before they can be
treated as confidential. The GLO template helper is intentionally plaintext
only and rejects an `encryption` declaration so it cannot accidentally publish
plaintext marked as encrypted. See [SECURITY.md](./SECURITY.md) for the
required ciphertext, key, signer, and metadata rules.

## Repository ownership

| Path | Responsibility |
| --- | --- |
| `packages/bnos-core/src/glo` | Open protocol types, kinds, tags, parsing, filters, legacy conversion |
| Other `packages/bnos-core` modules | Auth, encryption, relay, sync, persistence adapters |
| `bnos-space`, `bnos-svelte` | Open-source product and reference implementation |
| `bdgo-os` | Enterprise platform and subscription features |
| `bdgo-svelte` | Enterprise Svelte client |

Enterprise-only fields belong in extensions until they are useful to multiple
clients. Subscription objects are part of the shared protocol so an
organization can inspect portable plan, invoice, payment, and usage records;
provider credentials and server secrets are never GLO data.
