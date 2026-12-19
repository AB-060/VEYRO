# VEYRO infrastructure (planned — Phase 4)

Nothing is implemented here yet.

This directory will hold declarative deployment configuration for the relay:

- Hetzner Cloud server provisioning (Germany region), full-disk encryption.
- PostgreSQL and Tor onion-service configuration.
- Hardened OS baseline, firewall (no public ports except SSH from allowlisted
  hosts), automatic security updates.
- Backup encryption and rotation matching `../docs/database.md`.

**Never commit** credentials, API tokens, SSH keys or onion-service private
keys here. They are supplied at deploy time from a secret store.
