# hooks/ — reserved (Phase 2+)

**Future responsibility:** shared React hooks that more than one screen needs
(e.g. `useIdentity`, `useConnectionState`).

**Implemented in:** Phase 2 onward, when the first shared hook is needed.
The theme hook currently lives with the theme (`src/theme`, `useTheme`).

**Technology:** React hooks, TypeScript.

**Must NOT be implemented yet:** hooks that fake identity, encryption or
connection state. Hooks must never hold private keys or plaintext secrets.
