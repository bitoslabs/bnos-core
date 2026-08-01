# Nostr Kind Audit

## Findings

The legacy registry is a useful deployed compatibility map, but it must not be
described as a global Nostr standard:

- custom business kinds occupy globally shared addressable space;
- current Nostr registry entries overlap some allocated values;
- `PM_COMMENT` and `PM_MILESTONE` both use `31105`;
- `isReplaceableKind` calls `30000–39999` replaceable, while current NIP-01
  terminology is addressable;
- the comment above `POS_ALERT` calls it parameterized replaceable even though
  kind `1050` is regular;
- `ENCRYPTED_DM` kind `4` is legacy and NIP-04 is deprecated in favor of modern
  private-message mechanisms.

The machine-readable `nostr-protocol/registry-of-kinds` audit on 2026-07-27
found these deployed semantic conflicts:

| BNOS name | Kind | Registered meaning |
| --- | ---: | --- |
| `TYPING_INDICATOR` | `1040` | OpenTimestamps |
| `STAFF_AUTH` | `22242` | Client Authentication |
| `MEMBERSHIP` | `30311` | Live Event |
| `MEMBERSHIP_SUBSCRIPTION` | `30312` | Interactive Room |
| `PROMOTION` | `30313` | Conference Event |
| `MEMBERSHIP_CHECK_IN` | `30315` | User Statuses |
| `CYCLE_COUNT` | `30402` | Classified Listing |

The same list is exported as `NOSTR_KIND_REGISTRY_CONFLICTS` so migration and
diagnostic code does not need to scrape documentation.

## Policy

1. `NOSTR_KINDS` in existing apps remains a legacy compatibility API.
2. `GLO_KIND_BY_TYPE` is the authoritative model-to-kind mapping for known
   canonical objects.
3. Kind allocation follows lifecycle first: regular for immutable history,
   ephemeral for transient messages, and addressable for mutable entities.
   Kind `30078` is only the fallback for unknown application-data types.
4. If a public feature has a suitable NIP, implement that NIP directly rather
   than wrapping it in GLO.
5. A legacy collision is fixed with a read alias and a new canonical GLO type,
   never by silently changing a number already published to relays.
6. Project-manager objects should move to `project.*` GLO types. Until then,
   the duplicate `31105` value must be disambiguated from content and existing
   readers, and no new records should rely on the number alone.

## Registry ownership

`packages/bnos-core/src/events/kinds.ts` owns deployed values, lifecycle
classification, aliases, and public-registry conflict metadata.
`packages/bnos-core/src/glo/kinds.ts` contains the lifecycle-aware canonical
model-to-kind mapping. `packages/bnos-core/src/glo/legacy.ts` owns the explicit
mapping between legacy events and canonical types.

When a new type is proposed, add:

1. a GLO object type and minimal cross-client fields;
2. tags needed for relay lookup;
3. an example fixture;
4. a parser round-trip test;
5. legacy mapping only if deployed data already exists.
