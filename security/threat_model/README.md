# VEYRO threat model

> Version 0.1 — Phase 1 draft. Describes the *target* system; nothing listed
> as a mitigation is implemented yet unless marked **[Implemented]**.

## System decomposition

| Component | Trust | Holds |
|-----------|-------|-------|
| React Native UI | Device, app sandbox | Non-secret view state |
| Kotlin bridge | Device, app sandbox | Transient handles |
| Rust core | Device, app sandbox | Keys in memory during use |
| Android Keystore | Device TEE / StrongBox | Wrapping key (non-exportable) |
| SQLCipher DB | Device storage, encrypted | Messages, contacts, session state |
| Tor network | Untrusted transport | Encrypted cells |
| Relay server | Untrusted for confidentiality | Ciphertext envelopes, public keys |

## Threats and planned mitigations (STRIDE)

| # | Threat | Category | Planned mitigation | Phase |
|---|--------|----------|--------------------|-------|
| T1 | Server reads messages | Information disclosure | E2EE; server stores ciphertext only | 5 |
| T2 | Server builds social graph | Information disclosure | Sealed sender, no contact tables, onion-only access | 4–6 |
| T3 | Network observer learns IP / who talks to whom | Information disclosure | Tor, fail-closed transport | 6 |
| T4 | Impersonation of a contact | Spoofing | Identity keys + fingerprint / QR verification | 2, 5 |
| T5 | MITM on key exchange | Tampering | Signed prekeys, verification UX | 5 |
| T6 | Stolen locked device | Information disclosure | SQLCipher + Keystore-wrapped keys | 3 |
| T7 | Keys leaked via JS / logs | Information disclosure | Keys stay in Rust; no secret logging; lints | 2+ |
| T8 | Cloud backup exfiltration | Information disclosure | `allowBackup=false`, data-extraction rules **[Implemented]** | 1 |
| T9 | Malformed message crashes / exploits client | Elevation / DoS | Rust parsing, no `unwrap`, fuzzing | 5, 7 |
| T10 | Relay flooding | Denial of service | Rate limiting per mailbox, envelope size caps | 4 |
| T11 | Supply-chain compromise | Tampering | Lockfiles, minimal deps, dependency review, reproducible builds | all, 7 |
| T12 | Screenshots / recents leak content | Information disclosure | `FLAG_SECURE` option | 5 |

## Assumptions

- The Android OS and Keystore are not compromised.
- Tor provides sender/receiver unlinkability against non-global adversaries.
- Users verify contacts for high-assurance conversations.
