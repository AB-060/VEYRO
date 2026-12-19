# mobile/src — application source layout

Dependencies point inward: `screens → components/hooks → stores/services → models`.

| Folder | Contents | Status |
|--------|----------|--------|
| `app/` | Root component and global providers | Implemented |
| `navigation/` | Root stack navigator and typed route params | Implemented |
| `theme/` | Colour, spacing, radius and type tokens; light/dark `ThemeProvider` | Implemented |
| `components/` | Reusable themed UI (`AppText`, `Button`, `Screen`, `StatusBadge`, `Wordmark`) | Implemented |
| `screens/onboarding/` | Splash, onboarding pager, welcome | Implemented |
| `screens/authentication/` | Identity creation — placeholder only | Placeholder |
| `screens/privacy/` | Privacy settings — status list, no toggles | Placeholder |
| `screens/contacts/`, `screens/profile/` | QR contacts, profile | Reserved — Phase 2 (README only) |
| `screens/chats/` | Conversation list and view | Reserved — Phase 5 (README only) |
| `hooks/` | Shared React hooks | Reserved (README only) |
| `stores/` | Client state (non-secret only) | Reserved (README only) |
| `services/` | The only JS layer allowed to call native modules | Reserved — Phase 2 (README only) |
| `models/` | Domain types shared across layers | Reserved — Phase 2 (README only) |

Reserved folders contain only a README describing their future
responsibility, phase, technology and what must not be built yet.

**Never** store keys, secrets or message plaintext in JS state, AsyncStorage
or logs. Secrets live in the Rust core and Android Keystore only.
