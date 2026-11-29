# Lost Connection Fullscreen Overlay (`lost-connection-overlay`)

Self-contained, silent **Fullscreen Overlay** for Lost Connection & Weak Internet detection powered by offline-cached `arena-intro-video` assets.

- **Fullscreen Overlay Only**: Covers the viewport or container as a silent fullscreen overlay (`inset: 0`) with zero transitions and pre-mounted words (`Connection Lost` / `Poor Internet Connection`) ready immediately.
- **Transparent Background Option**: Set `transparent: true` (or adjust `backgroundOpacity`) so the fullscreen overlay does not cover/hide your app or game background underneath.
- **Dedicated Sizing File**: Resize content smaller or bigger (`makeSmaller()`, `makeBigger()`, `setScale()`, `setDimensions()`) via `lost-connection-sizing.js`.

See `HOW_TO_USE_README.txt` for full app/game integration steps and sizing file documentation.
