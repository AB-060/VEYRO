//! # veyro-crypto
//!
//! Cryptographic primitives for the VEYRO security core.
//!
//! **Status: boundary only (Phase 1). Nothing in this crate encrypts,
//! signs or derives anything yet.**
//!
//! ## Responsibility
//! - Thin, typed wrappers around audited, widely reviewed libraries
//!   (selection is a Phase 2 / Phase 5 decision, documented in
//!   `docs/security.md`). VEYRO does not design its own primitives or
//!   protocols.
//! - Secret-holding types that are zeroised on drop and never implement
//!   `Debug`/`Display` in a way that could print key material.
//! - A cryptographically secure random source backed by the OS.
//!
//! ## Must not
//! - Perform I/O, networking or persistence.
//! - Depend on any other VEYRO crate (this is the bottom of the graph).
