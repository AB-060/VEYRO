# VEYRO Roadmap

Android only. One-to-one conversations only for the first release.
Out of scope for the first release: iOS, groups, voice/video calls.

## Phases

| # | Phase | Main deliverables | Status |
|---|-------|-------------------|--------|
| 1 | Foundation & project setup | Repository, React Native Android app shell, theme, navigation, foundation screens, Rust workspace boundaries, documentation | **Complete — see checklist** |
| 2 | Identity & key storage | `veyro-ffi` + Kotlin bridge, identity key generation, random Public ID, Android Keystore wrapping, QR code display/scan, optional username format | Not started |
| 3 | Encrypted local storage | SQLCipher database, key wrapped by Keystore, local models for contacts and messages | Not started |
| 4 | Backend & relay | Rust/Axum relay, PostgreSQL schema, prekey directory, temporary delivery queue, Hetzner deployment | Not started |
| 5 | End-to-end encrypted messaging | Established E2EE protocol via reviewed library, 1:1 chat UI, contact verification | Not started |
| 6 | Tor integration | Embedded Arti/Tor client, onion-service relay, fail-closed transport, leak tests | Not started |
| 7 | Hardening & release | Threat-model review, external audit, release signing, reproducible builds, store/F-Droid distribution | Not started |

## Phase 1 completion checklist

- [x] Repository connected to `github.com/AB-060/VEYRO`
- [x] React Native (0.88.2) Android project in `mobile/`, no iOS files
- [x] TypeScript configured (strict, via `@react-native/typescript-config`)
- [x] Application ID `com.veyro.messenger`, display name `VEYRO`
- [x] Theme foundation: tokens, light/dark, `ThemeProvider`
- [x] Navigation: typed native stack
- [x] Screens: splash, onboarding, welcome, authentication (placeholder),
      privacy settings (placeholder)
- [x] Rust core workspace with crypto / identity / sessions / backup crates
- [x] Kotlin ↔ Rust integration strategy documented
- [x] Documentation: README, CLAUDE.md, architecture, security, database,
      network, roadmap, threat model
- [x] `.gitignore` protects secrets and generated files
- [x] Android debug build succeeds (`./gradlew assembleDebug`, all 4 ABIs)
- [x] Lint, type-check and unit tests pass (10 Jest tests)
- [x] Rust workspace verified: `cargo fmt --check`, `cargo check`,
      `cargo clippy -D warnings`, `cargo test` (no tests yet — no logic)
- [x] Production JS bundle builds (`react-native bundle`)
- [x] Launched on a Genymotion virtual device (Android 15 / API 35, x86_64):
      splash → onboarding (tap and swipe) → welcome → authentication and
      privacy placeholders → back navigation, in light and dark mode; no JS
      errors in logcat; `ALLOW_BACKUP` flag confirmed off by `dumpsys package`
- [x] VEYRO launcher icon (adaptive + legacy) and Android 12+ system splash

## Remaining work (beyond Phase 1)

Everything in Phases 2–7. In particular, **no** identity, encryption,
storage, networking or backend functionality exists yet.
