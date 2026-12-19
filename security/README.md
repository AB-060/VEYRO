# VEYRO security process

- `threat_model/` — the living threat model. Update it whenever a feature
  changes what data exists, where it is stored, or who can reach it.
- `../docs/security.md` — security requirements and current limitations.

## Rules

1. A security property is "implemented" only when code **and** tests exist.
2. Every new dependency is reviewed (maintenance, licence, security record).
3. No custom cryptography. Library choices are recorded before use.
4. Secrets are never committed. If one is committed by mistake, treat it as
   compromised: rotate it first, then clean up.

## Reporting a vulnerability

Until a dedicated private channel is published, please open a GitHub
security advisory on the repository (Security → Report a vulnerability)
rather than a public issue.
