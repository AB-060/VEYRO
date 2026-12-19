//! # veyro-identity
//!
//! Account identity for VEYRO.
//!
//! **Status: boundary only (Phase 1). No identity is generated yet.**
//!
//! ## Responsibility (planned, Phase 2)
//! - Generate the long-term identity key pair on the device.
//! - Derive the random **Public ID** that other users see and scan as a
//!   QR code. No phone number or e-mail address is involved.
//! - Produce and verify safety numbers / fingerprints for contact
//!   verification.
//!
//! ## Must not
//! - Persist private keys itself. Persistence is the host's job and goes
//!   through Android Keystore-wrapped storage (see `docs/security.md`).
//! - Contain any notion of usernames beyond validating their format; the
//!   optional username is a server-side lookup alias, not an identity.
