# GLO security contract

This document consistently uses **encryption**. Signing proves the event
author; encryption protects payload confidentiality. They are separate steps.

## Visibility is not encryption

| Visibility | Meaning | Plaintext allowed? | Confidential by itself? |
| --- | --- | --- | --- |
| `public` | Intended for discovery on relays | Yes, if safe for everyone | No |
| `organization` | Intended for an organization's authorized users | Only if disclosure is acceptable | No |
| `private` | Intended for explicitly authorized recipients | Only if disclosure is acceptable | No |

Nostr events, tags, event IDs, authors, timestamps, kinds, and relay delivery
are observable by relays and anyone with access to them. A visibility tag is
useful for routing and policy but never hides this metadata.

## Current implementation boundary

`createGloEventTemplate` publishes a plaintext JSON GLO envelope. It rejects
objects with `encryption` metadata. Therefore, the core v1 helper supports
plaintext publication only; `organization` and `private` are not confidential
when sent through it.

A future ciphertext adapter must encrypt before publishing and decrypt before
`parseGloEvent`. It must not claim encryption merely by adding `encrypted`,
`encryption`, or `encryption-key` tags. Those tags are descriptive metadata,
not cryptography.

## Event examples

The JSON below omits `id`, `pubkey`, and `sig` for readability. Production
events must be signed only after their final tags and content are complete.

### 1. Normal public event — plaintext is intentional

Use this only for information safe for every relay, indexer, and observer to
read, such as a published product name and public price.

```json
{
  "kind": 30100,
  "created_at": 1785100000,
  "tags": [
    ["d", "org.bitos.glo:v1:catalog.product:coffee-001"],
    ["L", "org.bitos.glo"],
    ["l", "catalog.product", "org.bitos.glo"],
    ["t", "glo:type:catalog.product"],
    ["glo-version", "1"],
    ["visibility", "public"],
    ["alt", "Public coffee product"]
  ],
  "content": "{\"spec\":\"org.bitos.glo\",\"version\":1,\"type\":\"catalog.product\",\"id\":\"coffee-001\",\"scope\":{},\"visibility\":\"public\",\"data\":{\"name\":\"Coffee\",\"price\":35000,\"currency\":\"LAK\"}}"
}
```

This is a normal plaintext GLO event and is supported by
`createGloEventTemplate`.

### 2. Organization-scoped, but still plaintext

This is valid for non-sensitive operational data on a relay the organization
chooses to use. `visibility: organization` does not make it encrypted. Do not
put customer details, invoices, staff information, or secrets in this form.

```json
{
  "kind": 30400,
  "created_at": 1785100000,
  "tags": [
    ["d", "org.bitos.glo:v1:inventory.adjustment:count-001"],
    ["L", "org.bitos.glo"],
    ["l", "inventory.adjustment", "org.bitos.glo"],
    ["t", "glo:type:inventory.adjustment"],
    ["organization", "org-001"],
    ["t", "glo:organization:org-001"],
    ["glo-version", "1"],
    ["visibility", "organization"]
  ],
  "content": "{\"spec\":\"org.bitos.glo\",\"version\":1,\"type\":\"inventory.adjustment\",\"id\":\"count-001\",\"scope\":{\"organizationId\":\"org-001\"},\"visibility\":\"organization\",\"data\":{\"productId\":\"coffee-001\",\"quantityDelta\":-2}}"
}
```

### 3. Encrypted organization event — required for confidential data

This is the target shape for a future reviewed ciphertext adapter; it is **not
created or parsed by the current GLO helper**. The `content` value must be real
NIP-44 ciphertext, not JSON with a renamed field. The visible organization ID,
object type, and address still disclose metadata, so use opaque identifiers
where needed.

```json
{
  "kind": 30200,
  "created_at": 1785100000,
  "tags": [
    ["d", "org.bitos.glo:v1:commerce.order:order-001"],
    ["L", "org.bitos.glo"],
    ["l", "commerce.order", "org.bitos.glo"],
    ["organization", "org-001"],
    ["visibility", "organization"],
    ["encrypted"],
    ["encryption", "nip44-v2"],
    ["encryption-key", "org-key-2026-07"]
  ],
  "content": "<NIP-44 ciphertext for the complete GLO envelope>"
}
```

After signature verification, the recipient selects the authorized key,
decrypts `content`, validates the resulting complete GLO envelope, and then
applies organization authorization. The `encryption-key` value is a non-secret
key version reference; it is never key material.

### 4. Encrypted private event — explicitly addressed recipient

For a record intended for one recipient, encrypt the complete envelope for the
recipient and include a public `p` routing tag. Use the NIP-17/NIP-59 flow when
the record is a person-to-person Nostr message.

```json
{
  "kind": 30962,
  "created_at": 1785100000,
  "tags": [
    ["d", "org.bitos.glo:v1:subscription.invoice:invoice-001"],
    ["p", "<recipient-hex-pubkey>"],
    ["visibility", "private"],
    ["encrypted"],
    ["encryption", "nip44-v2"]
  ],
  "content": "<NIP-44 ciphertext for the complete GLO envelope>"
}
```

The recipient pubkey, kind, timestamp, and any tags remain visible. Avoid
putting names, invoice numbers, customer IDs, or summaries in those tags.

## Required encrypted-payload design

- Use [NIP-44](https://github.com/nostr-protocol/nips/blob/master/44.md) for a
  versioned encrypted payload. Do not start new work on deprecated NIP-04.
- For person-to-person Nostr messages, use [NIP-17](https://github.com/nostr-protocol/nips/blob/master/17.md)
  and [NIP-59](https://github.com/nostr-protocol/nips/blob/master/59.md), which
  define the private-message and gift-wrap flow.
- Keep ciphertext in event `content`; authenticate/decrypt it before trusting
  its GLO type, scope, ownership, or authorization fields.
- Keep any visible routing tags minimal and non-sensitive. Organization IDs,
  location IDs, object types, and `alt` summaries can disclose business
  relationships even when content is encrypted.
- Bind the cipher envelope to the event author, recipient or organization-key
  reference, protocol version, and intended GLO address to prevent payload
  substitution between objects.
- Verify the Nostr signature and enforce application authorization after
  decryption. A valid signature alone does not grant organization access.

## Key and data handling

- Never put `nsec`, shared secrets, private key material, recovery phrases, or
  unencrypted access tokens in GLO data, extensions, tags, URLs, logs, or
  browser storage.
- A `keyId` may identify a key version, but it must not contain key material or
  reveal sensitive membership information.
- Rotate organization keys on member removal or compromise; retain only the
  minimum historical keys required to read retained records.
- Do not put personal data, payment credentials, invoices, supplier terms, or
  internal notes in `public` events. Prefer opaque IDs over human-readable
  identifiers in exposed tags.
- Deletion events are not secure erasure: relays and peers may retain copies.
  Encrypt sensitive data before its first publication and minimize retention.

## Publishing checklist

1. Classify the record as `public`, `organization`, or `private`.
2. Remove secrets and unnecessary personal data from all tags and summaries.
3. For confidential content, choose recipient/key authorization and create a
   NIP-44 ciphertext envelope before signing and publishing.
4. Sign the final event, verify it on receipt, then apply organization and
   domain authorization rules.
5. Treat decrypted data as sensitive in UI state, logs, analytics, backups,
   and error reporting.

Until a reviewed ciphertext adapter is released, use a private backend or
trusted encrypted storage for confidential business records; do not represent
plaintext GLO events as encrypted.
