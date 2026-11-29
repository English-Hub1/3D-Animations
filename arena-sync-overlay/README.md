# Arena Sync & Connection Overlay (`arena-intro-video`)

Self-contained overlay & floating widget powered by `arena-intro-video` (`TRIVIA RUMBLE ELITE` + `Connecting to the Arena`).

Automatically pops up whenever:
1. **App is still loading on startup** (`showOnBoot: true` until `markAppReady()` is called)
2. **App is syncing data in the background** (`setSyncing(true)` or `trackSync(promise)`)
3. **User loses internet connection** (`offline` event / `navigator.onLine === false`)
4. **Connection is slow or unstable** (`poor-connection` via Network Information API + real latency/reachability probes)

The video and poster are pre-cached into Blob memory while online so the `arena-intro-video` continues playing smoothly even after complete internet disconnection.

See `HOW_TO_USE_README.txt` for Vanilla JS, React, and Next.js integration steps.
