# VEYRO Security

> **Current state (Phase 1): no security feature is implemented.** This
> document defines requirements. Items are marked **[Implemented]** only once
> they are built and tested.

## 1. Threat model overview

Detailed model: `security/threat_model/`.

**Assets:** message content, identity private keys, session state, the social
graph (who talks to whom, when), user metadata (IP, device, timing).

**Adversaries considered:**

| Adversary | Capability | Goal |
|-----------|-----------|------|
| Network observer (ISP, Wi-Fi, state) | Passive/active traffic capture | Read messages, learn who talks to whom |
| Compromised or coerced server | Full server and database access | Read messages, build social graph |
| Malicious contact | Valid account, sends crafted data | Exploit parser bugs, impersonate |
| Lost/stolen device (locked) | Physical access, no unlock | Extract keys or messages |
| Malicious app on device | Normal app permissions | Read VEYRO data |

**Out of scope (stated honestly):** a fully compromised (rooted, malware-
controlled) unlocked device; an attacker with the user's unlock credentials;
global passive adversaries able to correlate Tor traffic end-to-end.

## 2. Data minimisation

- No mandatory phone number or email address. Identity is a random Public ID.
- Username is optional and can be removed.
- Contact discovery by QR code / Public ID; no address-book upload.
- Server stores only ciphertext envelopes in transit and short-lived routing
  data. No IP logging (server reachable only via onion service).
- No analytics, advertising, crash-reporting or tracking SDKs.
  **[Implemented]** — none are included in the current build.
- `android:allowBackup="false"` and data-extraction rules exclude app data
  from cloud backup and device transfer. **[Implemented]**

## 3. Key management principles

- Keys are generated on the device, inside the Rust core, from the OS CSPRNG.
- Private keys never enter JavaScript and are never written to AsyncStorage,
  plain files, logs, or crash reports.
- At rest, secrets are encrypted with a non-exportable key in the Android
  Keystore (StrongBox when available).
- Secret types in Rust are zeroised on drop.
- Identity keys can only leave the device inside a user-controlled,
  passphrase-protected backup (memory-hard KDF). Servers never receive backups.

## 4. End-to-end encryption requirements

- Use an established, published and analysed protocol (X3DH/PQXDH-style
  asynchronous key agreement + Double Ratchet) via a reviewed implementation.
  **No custom protocol or primitive design.**
- Forward secrecy and post-compromise security for one-to-one sessions.
- Contact verification via comparable fingerprints / QR scan.
- Sealed-sender style envelopes so the server does not learn the sender.
- Library selection, versions and rationale will be recorded here before any
  Phase 5 code is written.

## 5. Tor requirements

- All client ↔ server traffic over Tor to an onion service (see `network.md`).
- **Fail-closed:** in strict privacy mode, if Tor is unavailable, nothing is
  sent; there is no clear-net fallback.
- No DNS resolution outside Tor; verified by leak tests before release.

## 6. Security limitations (current)

- Phase 1 contains UI scaffolding only. There is **no** encryption, identity,
  networking, or secure storage in the app today.
- The Android build is a debug build signed with the local SDK debug key; no
  release signing exists.
- The Rust core is crate boundaries only and is not yet linked into the app.
- No external security audit has taken place.
