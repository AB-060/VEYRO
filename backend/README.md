# VEYRO backend (planned — Phase 4)

Nothing is implemented here yet.

**Planned stack:** Rust, Axum, PostgreSQL (self-hosted, Hetzner Cloud,
Germany). Redis only if a measured need appears.

**Role:** a store-and-forward relay for end-to-end encrypted envelopes. It
never sees plaintext, phone numbers, emails, contact lists or client IPs, and
is reachable only as a Tor onion service.

See `../docs/architecture.md`, `../docs/database.md` and `../docs/network.md`.
