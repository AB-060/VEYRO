//! # veyro-sessions
//!
//! End-to-end encrypted session management for one-to-one conversations.
//!
//! **Status: boundary only (Phase 1). End-to-end encryption is NOT
//! implemented.**
//!
//! ## Responsibility (planned, Phase 5)
//! - Establish sessions with an established, published protocol
//!   (asynchronous key agreement plus a double-ratchet style message
//!   ratchet) using a reviewed implementation, not a custom design.
//! - Encrypt and decrypt message payloads; produce opaque ciphertext for
//!   the transport layer.
//! - Serialise session state so the host can store it encrypted.
//!
//! ## Must not
//! - Talk to the network or the server directly.
//! - Hand plaintext or key material to the JavaScript layer.
