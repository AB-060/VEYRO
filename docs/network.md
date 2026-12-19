# VEYRO Network Privacy

> **Status: [Planned] — Phase 6.** The current app makes no network requests
> of its own. (Debug builds talk to the local Metro bundler only.)

## 1. Tor integration objectives

- Embed a Tor client in the app — **Arti** (the Rust Tor implementation) is
  the primary candidate; its Android maturity, onion-service client support
  and binary size are evaluated in a Phase 6 feasibility spike. Embedding the
  C `tor` binary is the fallback.
- No dependency on a separately installed app (e.g. Orbot) for core function.
- Hide the client's IP address from the server and the server's location from
  network observers.

## 2. Onion Service architecture

```
VEYRO app ── Tor circuit ──▶ rendezvous ◀── Tor circuit ── relay (onion service)
```

- The relay is reachable **only** as a v3 onion service; it has no public
  clear-net API.
- The onion address is pinned in the app build; rotation is handled by a
  signed configuration update.
- Server-side, the Axum service binds to localhost; the Tor daemon forwards
  onion traffic to it. The server never learns client IPs.

## 3. Fail-closed requirement

- In **strict privacy mode** (default), every outbound request goes through
  the Tor transport. If Tor is not bootstrapped or a circuit fails, the
  request fails — it is never retried over the clear-net.
- The transport layer is the only component allowed to open sockets
  (`native/android/network`). Other code cannot bypass it.
- The UI shows connection state truthfully ("Connecting via Tor", "Offline").

## 4. DNS / IP leak testing requirements

Before Phase 6 is considered complete:

- Capture all device traffic (e.g. `tcpdump` on emulator / PCAP on a test
  network) during: first launch, sending, receiving, backgrounding, network
  switch Wi-Fi ↔ mobile, airplane-mode toggle, Tor bootstrap failure.
- **Pass criteria:** zero DNS queries from the app's UID; zero TCP/UDP
  connections except to Tor guard relays / bridges.
- Test with Android "Always-on VPN / Block connections without VPN" off and on.
- Verify no third-party libraries (images, fonts, analytics) perform requests.
- Automate the check in CI against an emulator where feasible.
