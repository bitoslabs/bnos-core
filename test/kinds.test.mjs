import assert from "node:assert/strict";
import test from "node:test";

import {
  NOSTR_KIND_REGISTRY_CONFLICTS,
  getKindLifecycle,
  getKindNames,
  isAddressableKind,
  isReplaceableKind,
} from "../dist/events/kinds.js";

test("classifies NIP-01 kind lifecycles", () => {
  assert.equal(getKindLifecycle(1), "regular");
  assert.equal(getKindLifecycle(10_002), "replaceable");
  assert.equal(getKindLifecycle(22_242), "ephemeral");
  assert.equal(getKindLifecycle(30_100), "addressable");
  assert.equal(isAddressableKind(30_100), true);
  assert.equal(isReplaceableKind(10_002), true);
  assert.equal(isReplaceableKind(30_100), true);
});

test("preserves duplicate deployed names and registry conflict metadata", () => {
  assert.deepEqual(getKindNames(31_105), ["PM_COMMENT", "PM_MILESTONE"]);
  assert.equal(
    NOSTR_KIND_REGISTRY_CONFLICTS.some(
      ({ name, kind }) => name === "MEMBERSHIP" && kind === 30_311,
    ),
    true,
  );
});
