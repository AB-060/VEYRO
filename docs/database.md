# VEYRO Database Design (proposal)

> **Status: [Planned] — Phase 4.** Nothing here is implemented. This is a
> minimal schema proposal for review.

Server database: PostgreSQL, self-hosted on Hetzner Cloud (Germany).
Client database: SQLite with SQLCipher, key wrapped by Android Keystore (Phase 3).

## 1. Principles

- Store the minimum needed to route ciphertext. If a field is not required to
  deliver a message, it is not stored.
- Server rows hold no plaintext and nothing that links two Public IDs as
  contacts.
- Everything has an expiry.

## 2. Minimal server schema

```sql
-- Account: one row per Public ID. No phone, email, name, IP or device info.
CREATE TABLE accounts (
    public_id        TEXT PRIMARY KEY,         -- random, client-generated
    identity_key     BYTEA NOT NULL,           -- public key only
    auth_key_hash    BYTEA NOT NULL,           -- for mailbox access auth
    created_day      DATE NOT NULL             -- day granularity only
);

-- Optional username alias. Deleting the row removes the alias entirely.
CREATE TABLE usernames (
    username_hash    BYTEA PRIMARY KEY,        -- hash of normalised username
    public_id        TEXT NOT NULL REFERENCES accounts ON DELETE CASCADE
);

-- Prekeys for asynchronous session setup (public material only).
CREATE TABLE signed_prekeys (
    public_id        TEXT PRIMARY KEY REFERENCES accounts ON DELETE CASCADE,
    key_id           INTEGER NOT NULL,
    public_key       BYTEA NOT NULL,
    signature        BYTEA NOT NULL
);

CREATE TABLE one_time_prekeys (
    public_id        TEXT NOT NULL REFERENCES accounts ON DELETE CASCADE,
    key_id           INTEGER NOT NULL,
    public_key       BYTEA NOT NULL,
    PRIMARY KEY (public_id, key_id)            -- deleted when handed out
);

-- Temporary delivery queue. Sealed envelopes: sender not visible to server.
CREATE TABLE envelopes (
    id               UUID PRIMARY KEY,
    recipient_id     TEXT NOT NULL REFERENCES accounts ON DELETE CASCADE,
    ciphertext       BYTEA NOT NULL,
    expires_at       TIMESTAMPTZ NOT NULL      -- coarse (rounded) timestamp
);
CREATE INDEX envelopes_recipient ON envelopes (recipient_id);
CREATE INDEX envelopes_expiry    ON envelopes (expires_at);
```

## 3. Data that must never be collected

- Phone numbers, email addresses, real names, address books.
- IP addresses, device identifiers, advertising IDs, push tokens from
  third-party push services.
- Message plaintext, attachments in plaintext, sender identity of envelopes.
- Contact lists or any table linking two accounts.
- Precise timestamps of activity beyond what delivery strictly requires.
- Analytics events of any kind.

## 4. Temporary message delivery design

1. Sender encrypts on device and seals the envelope to the recipient.
2. Sender submits the envelope over Tor to the relay, addressed only to the
   recipient's mailbox (`recipient_id`).
3. Relay stores it in `envelopes` with an expiry.
4. Recipient authenticates to its mailbox over Tor, fetches envelopes and
   acknowledges them.
5. On acknowledgement the row is **deleted immediately** (hard delete).

## 5. Retention and deletion

| Data | Retention |
|------|-----------|
| Undelivered envelope | Deleted on acknowledgement, or after 14 days max (proposal) |
| One-time prekey | Deleted when served |
| Account | Until the user deletes it; cascades to all rows |
| Username | Until removed by the user |
| Server logs | No request logs containing identifiers; operational logs ≤ 7 days |
| Backups of the DB | Encrypted, ≤ 7-day rotation; contain only the data above |

Expired envelopes are purged by a scheduled job. `VACUUM` policy and disk
encryption on the host are part of Phase 4 infrastructure work.
