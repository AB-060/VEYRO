# VEYRO

VEYRO is a privacy-first, end-to-end encrypted messenger for Android.

> **Status: Phase 1 — Foundation & project setup.**
> The repository contains the Android app shell, theme, navigation, foundation
> screens, the Rust security-core workspace and the project documentation.
> **No messaging, identity, encryption, secure storage or networking feature is
> implemented yet.** See [`docs/roadmap.md`](docs/roadmap.md).

## Product vision

- **No mandatory phone number or email.** Identity is a random Public ID
  generated on the device; a username is optional.
- **QR code contact discovery** — no address-book upload.
- **End-to-end encrypted** one-to-one messaging using an established protocol.
- **Integrated Tor** connectivity, fail-closed.
- **Encrypted local storage** (SQLCipher + Android Keystore).
- **Minimal server data**: the relay only ever sees ciphertext.
- **No analytics, advertising or tracking SDKs.**

## Scope

- **Android only.** There is no iOS, web or desktop target.
- First release: one-to-one conversations. No groups, no voice/video calls.

## Technology stack

| Area | Technology | Status |
|------|-----------|--------|
| App | React Native 0.88.2, React 19.3, TypeScript, Community CLI | Implemented (foundation) |
| Navigation | React Navigation 7 (native stack), react-native-screens 4 | Implemented |
| Android host | Kotlin, Gradle 9.4.1, compile SDK 37, min SDK 24 | Implemented |
| Security core | Rust workspace (crypto, identity, sessions, backup) | Crate boundaries only |
| Native modules | Kotlin TurboModules, UniFFI/JNI bridge to Rust | Planned (Phase 2) |
| Local storage | SQLite + SQLCipher, Android Keystore | Planned (Phase 3) |
| Backend | Rust + Axum, PostgreSQL (Hetzner Cloud, Germany) | Planned (Phase 4) |
| Network | Embedded Tor (Arti), onion service | Planned (Phase 6) |

## Project structure

```
VEYRO/
├── mobile/                 React Native app (TypeScript)
│   ├── src/
│   │   ├── app/            Root component and providers
│   │   ├── navigation/     Typed root stack
│   │   ├── screens/        onboarding · authentication · privacy (+ reserved: chats, contacts, profile)
│   │   ├── components/     Reusable themed UI
│   │   ├── theme/          Tokens, light/dark ThemeProvider
│   │   └── hooks/ stores/ services/ models/   Reserved (README only)
│   ├── __tests__/          Jest tests
│   └── android/            Android host app (Kotlin), com.veyro.messenger
├── native/
│   ├── android/            Planned Kotlin modules: keystore, network, services
│   └── rust-core/          Rust workspace: crypto, identity, sessions, backup
├── backend/                Planned relay service (README only)
├── infrastructure/         Planned deployment config (README only)
├── security/               Security process and threat model
├── docs/                   architecture · security · database · network · roadmap
└── CLAUDE.md               Project rules and conventions
```

## Development setup

Requirements:

- Node.js ≥ 22.11 (verified with 24) and npm
- JDK 17 or 21 (verified with OpenJDK 21)
- Android SDK with `ANDROID_HOME` set; the Gradle build installs the required
  platform 37, build-tools 37.0.0 and NDK 27.1 if licences are accepted
- Rust stable ≥ 1.80 (for `native/rust-core`)
- An Android emulator or device to run the app

```bash
cd mobile
npm install
```

## Build and run

```bash
# JavaScript checks
cd mobile
npm run typecheck
npm run lint
npm test

# Android debug APK → mobile/android/app/build/outputs/apk/debug/app-debug.apk
cd android
./gradlew assembleDebug

# Run on a connected device / emulator (starts Metro)
cd ..
npm run android
```

```bash
# Rust core
cd native/rust-core
cargo fmt --all --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
```

Release builds are intentionally not signed: no keystore or signing
configuration is stored in this repository.

## Current development phase

Phase 1 of 7 — see [`docs/roadmap.md`](docs/roadmap.md) for the checklist and
what remains. Security requirements and current limitations are in
[`docs/security.md`](docs/security.md).
