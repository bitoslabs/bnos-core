# @bnos/core

Core library for the Bitcoin Network Operations System (BNOS).

`@bnos/core` provides fundamental utilities, types, and constants for building applications on top of the Nostr protocol and the BNOS ecosystem.

## Installation

You can install the package using npm, yarn, or pnpm:

```bash
npm install @bnos/core
# or
yarn add @bnos/core
# or
pnpm add @bnos/core
```

## Usage

### Authentication Utilities

The library includes robust utilities for handling Nostr keys and authentication snapshots.

```typescript
import { 
  normalizePrivateKey, 
  publicKeyToNpub,
  createAuthSnapshotFromPrivateKey 
} from '@bnos/core';

// Normalize a private key (handles npub, nsec, or hex formats)
const normalizedPrivKey = normalizePrivateKey('nsec1...');

// Convert a hex public key to an npub
const npub = publicKeyToNpub('hex_public_key');

// Create an auth snapshot
const authSnapshot = createAuthSnapshotFromPrivateKey('nsec1...');
```

### Nostr Event Kinds

Standard Nostr event kinds and utility functions for identifying them.

```typescript
import { NOSTR_KINDS, getKindName, isReplaceableKind } from '@bnos/core';

console.log(NOSTR_KINDS.TEXT_NOTE); // 1

console.log(getKindName(1)); // "TEXT_NOTE"

if (isReplaceableKind(10002)) {
  // Handle replaceable event
}
```

## Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for more details.

## Acknowledgments

A special thanks to **BitDigo** for their continued contributions, sponsorship, and support in building the foundational architecture of the Bitcoin Network Operations System (BNOS).

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
