# VEYRO Architecture

> Legend: **[Implemented]** exists in the repository and builds today.
> **[Planned]** is a design decision for a later phase; nothing exists yet.

## 1. Overview

```
┌──────────────────────────────────────────────────────────────┐
│  Android device                                              │
│                                                              │
│  ┌────────────────────────────────────────────┐              │
│  │ React Native UI (TypeScript)  [Implemented: shell]        │
│  │ screens · components · theme · navigation  │              │
│  │ stores · services                [Planned] │              │
│  └───────────────────┬────────────────────────┘              │
│                      │ TurboModules (JSI)                    │
│  ┌───────────────────▼────────────────────────┐              │
│  │ Kotlin host + native modules     [Planned] │              │
│  │ keystore · network (Tor) · services        │              │
│  └───────┬──────────────────────┬─────────────┘              │
│          │ FFI (UniFFI / JNI)   │ Android Keystore           │
│  ┌───────▼──────────────┐       │                            │
│  │ Rust security core   │       │  SQLCipher DB  [Planned]   │
│  │ crypto · identity ·  │       │                            │
│  │ sessions · backup    │ [Implemented: crate boundaries]    │
│  └──────────────────────┘                                    │
└──────────────────────────────┬───────────────────────────────┘
                               │ Tor (onion service)  [Planned]
                      ┌────────▼─────────┐
                      │ Rust/Axum relay  │ [Planned]
                      │ PostgreSQL       │
                      └──────────────────┘
```

## 2. Application layers

| Layer | Technology | Owns | Never does |
|-------|-----------|------|------------|
| UI | React Native + TypeScript | Rendering, navigation, user input, non-secret view state | Touch key material or plaintext at rest |
| Bridge | Kotlin TurboModules | Marshalling, threading, Android APIs (Keystore, services) | Business or crypto logic |
| Security core | Rust | All cryptography, identity, session state, backup format | I/O, networking, UI |
| Transport | Kotlin + Arti (Tor) | Onion-service connections, fail-closed policy | Send anything outside Tor in strict mode |
| Server | Rust + Axum | Store-and-forward of ciphertext, prekey directory | Store plaintext, contact graphs, IPs |

## 3. React Native architecture [Implemented: foundation]

- **React Native 0.88.2**, React 19, Community CLI, New Architecture (Fabric +
  TurboModules) and Hermes enabled — the template defaults.
- **Navigation:** React Navigation 7, native stack (`react-native-screens`).
  One root stack: `Splash → Onboarding → Welcome → {Authentication, PrivacySettings}`.
  Routes and params are typed in `src/navigation/types.ts`.
- **Theme:** `src/theme` defines semantic colour tokens for dark and light
  palettes, a 4-pt spacing scale, radii and a type scale. `ThemeProvider`
  follows the system colour scheme. Screens consume tokens via `useTheme()`.
- **Components:** small, themed primitives in `src/components`.
- **Tests:** Jest (`@react-native/jest-preset`) with react-test-renderer
  covering the app root, splash → onboarding navigation, theme and screens.
- **State:** no global state library yet. When one is needed (Phase 2+), it
  holds non-secret UI state only.
- **Services [Planned]:** `src/services` will be the only JS layer calling
  native modules, exposing typed, promise-based APIs that return public data
  and opaque handles — never private keys.

## 4. Kotlin integration [Planned]

- The host app (`mobile/android`, package `com.veyro.messenger`) is Kotlin.
- Feature modules (`native/android/{keystore,network,services}`) will be
  Gradle library modules, each exposing a TurboModule spec written in
  TypeScript and generated with React Native Codegen.
- All FFI calls into Rust run on a background dispatcher.
- Android Keystore holds a non-exportable AES-GCM wrapping key; Rust-serialised
  secrets and the SQLCipher key are stored wrapped by it.

## 5. Rust core boundaries [Implemented: crate skeletons]

`native/rust-core` is a Cargo workspace:

| Crate | Responsibility | Depends on |
|-------|---------------|------------|
| `veyro-crypto` | Wrappers over audited primitives, zeroising secret types, CSPRNG | — |
| `veyro-identity` | Identity key pair, random Public ID, fingerprints / safety numbers | crypto |
| `veyro-sessions` | One-to-one E2EE sessions using an established protocol | crypto, identity |
| `veyro-backup` | User-held, passphrase-protected encrypted backup | crypto |
| `veyro-ffi` *(Phase 2)* | The only crate with `unsafe`; exports the API to Kotlin | all |

Workspace-wide lints forbid `unsafe_code` and deny `unwrap`/`expect`/`panic`.
The core performs no I/O; storage and networking are provided by the host.

## 6. Future backend architecture [Planned]

- **Relay service:** Rust + Axum, exposed only as a Tor onion service.
- **Responsibilities:** accept sealed ciphertext envelopes addressed to a
  recipient mailbox, hold them until fetched or expired, publish and serve
  one-time prekeys, optional username → Public ID lookup.
- **Storage:** PostgreSQL (self-hosted, Hetzner Cloud, Germany). Redis only if
  a measured need appears (e.g. rate limiting). See `database.md`.
- **Not collected:** phone numbers, email addresses, IP addresses, contact
  lists, message content, read receipts in plaintext. See `security.md`.
