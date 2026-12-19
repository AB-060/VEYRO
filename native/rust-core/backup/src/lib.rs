//! # veyro-backup
//!
//! Encrypted, user-controlled backup and restore.
//!
//! **Status: boundary only (Phase 1). No backup format exists yet.**
//!
//! ## Responsibility (planned)
//! - Derive a backup key from a user-held recovery secret with a
//!   memory-hard key derivation function.
//! - Produce an authenticated, versioned, encrypted archive of identity
//!   and (optionally) message history that the user stores themselves.
//!
//! ## Must not
//! - Upload anything. VEYRO servers never receive backups.
//! - Weaken the identity's protection: a backup must never be easier to
//!   attack than the device itself.
