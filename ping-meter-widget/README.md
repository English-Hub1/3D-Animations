# Real-Time Ping HUD Badge (`ping-meter-widget`)

Self-contained, zero-dependency real-time internet latency HUD Badge for apps and games.

- **Real-Time Continuous Measurement**: Automatically probes live HTTP RTT every `1000ms` (or accepts WebSocket RTT samples via `pushSample(ms)`) with no reset button needed.
- **HUD Badge Only**: Compact 4-bar signal strength indicator, server label, quality status (`Excellent`, `Good`, `Fair`, `Poor`, `Offline`), and live `ms` readout.
- **Transparent & Place Anywhere**: Toggle `transparent: true` (or adjust `backgroundOpacity`) and pin it at any size into any corner or section via `ping-meter-sizing.js`.

See `HOW_TO_USE_README.txt` for full step-by-step integration instructions and sizing/placement documentation.
