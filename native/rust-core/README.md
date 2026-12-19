# VEYRO Rust core

The security core of VEYRO. All cryptographic operations will live here,
outside the JavaScript runtime and outside ordinary application storage.

> **Phase 1 status:** crate boundaries and build configuration only.
> No cryptography, identity, session or backup functionality is implemented.

## Crates

| Crate | Purpose | Will depend on |
|-------|---------|------------|
| `veyro-crypto` | Wrappers around audited primitives, secret types, CSPRNG | — |
| `veyro-identity` | Identity key pair, random Public ID, fingerprints | crypto |
| `veyro-sessions` | One-to-one E2EE sessions (established protocol) | crypto, identity |
| `veyro-backup` | User-held encrypted backup format | crypto |

A fifth crate, `veyro-ffi`, will be added in Phase 2 as the **only** crate
allowed to contain `unsafe` code and the only one exposed to Kotlin.

## Rules

- `unsafe_code` is forbidden workspace-wide (`[workspace.lints]`).
- `unwrap`, `expect` and `panic!` are denied by Clippy; errors are returned.
- No custom cryptographic protocols or primitives. Library selection is
  recorded in `docs/security.md` before any code is written.
- No I/O, networking or persistence inside the core; the host provides it.

## Kotlin ↔ Rust integration strategy

```
React Native (TS)  ──TurboModule──▶  Kotlin native module
                                         │
                                         ▼
                                  veyro-ffi (Rust, cdylib)
                                         │
                       ┌─────────────┬───┴──────────┬────────────┐
                    crypto        identity       sessions      backup
```

1. **Binding generation:** UniFFI (Mozilla) is the preferred candidate — it
   generates Kotlin bindings from a Rust interface definition, so no
   hand-written JNI glue is required. Hand-written JNI remains the fallback.
   The choice is confirmed in Phase 2 after a build spike.
2. **Packaging:** the core is cross-compiled for `arm64-v8a`, `armeabi-v7a`
   and `x86_64` with the Android NDK (via `cargo-ndk`) into `libveyro_ffi.so`
   and packaged as an Android library module consumed by `mobile/android`.
3. **Key material:** private keys never cross into JavaScript. Kotlin passes
   opaque handles; at rest, Rust-serialised secrets are encrypted with a key
   held in the Android Keystore (hardware-backed where available).
4. **Threading:** FFI calls are made from a Kotlin background dispatcher,
   never the UI thread.

## Development

Requires a Rust toolchain (stable, ≥ 1.80; verified with 1.100.1).

```bash
cd native/rust-core
cargo fmt --check
cargo clippy --workspace -- -D warnings
cargo test --workspace
```
