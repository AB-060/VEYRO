# models/ — reserved (Phase 2)

**Future responsibility:** domain types shared across layers — `PublicId`,
`Contact`, `Conversation`, `MessageMeta`, connection state.

**Implemented in:** Phase 2 (identity, contacts) and Phase 5 (messages).

**Technology:** TypeScript types only (no runtime logic).

**Must NOT:** contain types that carry private key material into JavaScript.
