# VEYRO — Project Rules

This file is the working agreement for anyone (human or automated) contributing
to VEYRO. Read it before changing anything. When this file and another document
disagree, this file wins; fix the other document.

## 0. Vision

VEYRO is a privacy-first, end-to-end encrypted messenger for Android:

- No mandatory phone number or email address; identity is a random Public ID
  generated on the device, with an optional username.
- Contacts are added by QR code or Public ID — no address-book upload.
- End-to-end encrypted one-to-one messaging; the server only relays ciphertext.
- Integrated Tor connectivity, fail-closed.
- Encrypted local storage; minimal server-side data; no analytics or ads.

## 1. Product identity

- The product name is **VEYRO**. Use it exactly, everywhere: app name, package
  metadata, documentation, UI, commit messages.
- Android application ID: `com.veyro.messenger`.
- Do not add tool, vendor or "generated-by" credits anywhere in the repository,
  commit messages, or UI. Do not invent authors, companies or contact details.

## 2. Scope

- **Android only.** Do not add iOS, web, desktop, or Expo configuration.
- First release: one-to-one conversations only. No groups, no voice/video calls.
- Work proceeds in phases (see `docs/roadmap.md`). Never implement work that
  belongs to a later phase without an explicit decision recorded in the roadmap.

### Phase boundaries

| Phase | Content | Status |
|-------|---------|--------|
| 1 | Foundation & project setup | Current |
| 2 | Identity & local key storage | Not started |
| 3 | Encrypted local storage | Not started |
| 4 | Backend & message relay | Not started |
| 5 | End-to-end encrypted messaging | Not started |
| 6 | Tor integration | Not started |
| 7 | Hardening, audit & release | Not started |

## 3. Architecture (summary)

Full description: `docs/architecture.md`.

```
mobile/              React Native (TypeScript, Community CLI) — UI & app logic
mobile/android/      Android host app (Kotlin) — the only place native code is wired in
native/android/      Planned Kotlin modules: network (Tor), keystore, services
native/rust-core/    Rust workspace — security core (crypto, identity, sessions, backup)
backend/             Planned Rust + Axum relay service (not started)
infrastructure/      Planned deployment configuration (not started)
security/            Threat model and security process
docs/                Architecture, security, database, network, roadmap
```

Layering rules:

1. **UI (React Native)** never sees private key material. It receives opaque
   handles, public data and results only.
2. **Kotlin** is the bridge: React Native modules call Kotlin, Kotlin calls Rust
   through a single FFI boundary, and Kotlin owns Android Keystore access.
3. **Rust core** owns all cryptographic operations and is built on audited,
   well-known libraries. No home-made cryptographic protocols or primitives.
4. Dependencies point inward: `screens → components/hooks → stores/services →
   models`. Services are the only JS layer allowed to call native modules.

### Kotlin native integration rules
- Native features are exposed to JS as TurboModules with a TypeScript spec
  (React Native Codegen). No legacy bridge modules.
- Kotlin calls Rust through one FFI crate (`veyro-ffi`, Phase 2; UniFFI
  preferred, JNI fallback). FFI calls run off the UI thread.
- Kotlin owns Android Keystore access; key material returned to JS is
  limited to public data and opaque handles.

### Future backend (Phase 4)
- Rust + Axum relay, reachable only as a Tor onion service.
- PostgreSQL self-hosted on Hetzner Cloud (Germany); Redis only when a
  measured need exists.

### Minimal database principles
- Server stores only what is needed to route ciphertext; everything expires.
- Never stored: phone numbers, emails, IP addresses, contact lists, message
  plaintext, envelope sender identity, analytics. Details: `docs/database.md`.
- Client: SQLite + SQLCipher, key wrapped by the Android Keystore (Phase 3).

### Tor integration requirements (Phase 6)
- Embedded Tor client (Arti evaluated first), onion-service-only relay.
- Fail-closed: no clear-net fallback in strict privacy mode; no DNS outside
  Tor; DNS/IP leak tests are a release gate. Details: `docs/network.md`.

## 4. Security requirements (non-negotiable)

- Never claim a security property that is not implemented **and** tested. Docs
  must label every feature as *implemented* or *planned*.
- Never store secrets, private keys, session keys, or message plaintext in
  AsyncStorage, MMKV, plain SQLite, logs, crash reports, or JS memory longer
  than necessary.
- Never put secrets in source code, config files, or commits (`.env`, keystores,
  signing configs, API keys, tokens). `.gitignore` blocks the common ones; check
  `git diff --cached` before each commit anyway.
- No analytics, advertising, crash-reporting or tracking SDKs.
- No phone number or email address may become mandatory.
- Network code must be fail-closed: in strict privacy mode, if Tor is
  unavailable, nothing is sent over the clear-net.
- Prefer fewer dependencies. Every new dependency needs a reason (maintenance
  status, licence, size, security record). Do not add a library for something
  a few lines of code can do; remove dependencies that become unused.
- Pin versions through lockfiles (`package-lock.json`, `Cargo.lock`).

## 5. Coding conventions

### TypeScript / React Native
- TypeScript `strict` mode; no `any` without a comment explaining why.
- Functional components and hooks only.
- Styling goes through the theme (`src/theme`): no hard-coded colours, spacing
  or font sizes in screens.
- Reusable UI lives in `src/components`; screens compose components.
- Every user-visible string describing security must be accurate for the
  current build (e.g. "planned", "not yet available").
- Run `npm run lint` and `npm run typecheck` and `npm test` before committing.

### Kotlin
- Kotlin only for new Android code (no new Java).
- Native modules are thin: validate input, call Rust or the Keystore, return.

### Rust
- `#![forbid(unsafe_code)]` in every crate except the single FFI crate.
- No `unwrap()`/`expect()` on data that crosses the FFI or comes from the network.
- Secret types implement zeroisation on drop and never derive `Debug`/`Display`
  that could print key material.
- Run `cargo fmt --check`, `cargo clippy -- -D warnings`, `cargo test`.

## 6. Git workflow

- Default branch: `main`. Small, focused commits; one coherent work unit each.
- Conventional commit messages: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`,
  `test:`, `build:`.
- Before every commit: review `git diff`, run the relevant checks, check for
  secrets, stage only the files of that work unit.
- Push after every completed work unit and confirm the push succeeded.
- Forbidden: `git push --force`, `git reset --hard`, rewriting published
  history, committing unrelated user changes, changing the Git identity.
- On an unexpected remote change or merge conflict: stop and report.

## 7. Development rules

- Inspect before modifying; never delete files you do not understand.
- No fake functionality: placeholder screens must say they are placeholders.
- No broken imports and no unused dependencies.
- Do not fabricate test or build results.
- Keep documentation in sync with the code in the same commit.
