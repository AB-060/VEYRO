# stores/ — reserved (Phase 2+)

**Future responsibility:** client-side UI state (selected conversation,
onboarding progress, non-secret preferences).

**Implemented in:** Phase 2/3, once real state exists. A state library is
added only if React context proves insufficient (decision recorded in
`docs/architecture.md`).

**Technology:** TypeScript; library to be decided (dependency rules in
`CLAUDE.md`).

**Must NOT:** store keys, secrets, session state or message plaintext — not
in memory longer than needed, and never in AsyncStorage/MMKV.
