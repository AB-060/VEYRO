# VEYRO native Android modules (planned)

Kotlin code that will back VEYRO's privacy features. **Nothing in this
directory is implemented in Phase 1** — it documents the intended module
boundaries so later phases slot in cleanly. Sub-directories are created when
their phase starts (Git does not track empty directories).

The Android host application itself lives in `mobile/android/`. These
modules will become Gradle library modules included by
`mobile/android/settings.gradle`.

| Module | Phase | Responsibility |
|--------|-------|----------------|
| `keystore/` | 2 | Android Keystore wrapper: holds the wrapping key that protects Rust-serialised secrets and the SQLCipher database key. StrongBox when available. |
| `network/` | 6 | Embedded Tor (Arti) client lifecycle, onion-service connectivity, fail-closed transport. No clear-net fallback in strict privacy mode. |
| `services/` | 4–6 | Delivery service and message fetch scheduling without third-party push providers. |

## Rules

- Kotlin only. Each module exposes a narrow interface to React Native
  through a TurboModule; business logic stays in Rust or TypeScript.
- Native modules never log secrets, keys, message content or Public IDs.
- No module may open a network socket except `network/`.
