# services/ — reserved (Phase 2)

**Future responsibility:** the only JavaScript layer allowed to call native
modules. Typed, promise-based wrappers around Kotlin TurboModules
(identity, keystore, storage, transport).

**Implemented in:** Phase 2 (identity/keystore), extended in Phases 3–6.

**Technology:** TypeScript, React Native TurboModules + Codegen specs.

**Must NOT be implemented yet:** any network client, any crypto in
JavaScript, or mock services that pretend features work. Services return
public data and opaque handles only — never private keys.
