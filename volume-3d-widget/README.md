# Volume 3D Control Widget

A drop-in, interactive 3D hardware volume control for web apps and browser games.

## Folder Contents

- `volume-3d-control.js` — Full Three.js interactive 3D hardware badge (beveled metallic frame, slate plate, animated 3D sound wave arcs, spring click recoil, and Web Audio chime feedback).
- `volume-3d-control.d.ts` — TypeScript definitions for `createVolume3DWidget`.
- `Volume3DWidget.tsx` — Ready-to-use React component wrapper.
- `image-volume-widget.js` — Zero-dependency 2.5D version using `assets/volume-badge.jfif` with CSS perspective tilt and clickable hotspot zones.
- `assets/volume-badge.jfif` — High-resolution 3D volume badge image asset.
- `example.html` — Minimal working HTML page using ES modules.

## Quick Start (Vanilla JS / HTML5 Games)

1. Install Three.js (`npm install three`) or use the `<script type="importmap">` shown in `example.html`.
2. Mount the widget into any container element:

```js
import { createVolume3DWidget } from './volume-3d-widget/volume-3d-control.js';

const volumeWidget = createVolume3DWidget(document.getElementById('hud-volume'), {
  initialVolume: 75,
  step: 10,
  background: 'transparent', // Transparent so it floats over your game canvas
  showStudioFloor: false,
  onChange: (percent, meta) => {
    // Connect to your app or game audio engine:
    myGameAudio.setMasterVolume(percent / 100);
    console.log('Volume:', percent, 'Muted:', meta.muted);
  },
});
```

## Quick Start (React / TypeScript)

```tsx
import { useState } from 'react';
import { Volume3DWidget } from './volume-3d-widget/Volume3DWidget';

export function SettingsVolume() {
  const [volume, setVolume] = useState(70);

  return (
    <div style={{ width: 320, height: 320 }}>
      <Volume3DWidget
        value={volume}
        background="transparent"
        showStudioFloor={false}
        onChange={(pct) => setVolume(pct)}
      />
    </div>
  );
}
```

## Quick Start (Zero-Dependency 2.5D Image Mode)

If your project does not use Three.js, use `image-volume-widget.js` with `assets/volume-badge.jfif`:

```js
import { createImageVolumeWidget } from './volume-3d-widget/image-volume-widget.js';

createImageVolumeWidget(document.getElementById('volume-slot'), {
  imageSrc: './volume-3d-widget/assets/volume-badge.jfif',
  initialVolume: 70,
  onChange: (percent) => {
    myAudioElement.volume = percent / 100;
  },
});
```

## Click Interactions

- **Main Speaker Cone**: Increases volume (`+10%`)
- **Small Bottom Speaker**: Decreases volume (`-10%`)
- **Wave Arcs (Inner / Middle / Outer)**: Jumps to `35%` / `70%` / `100%`
- **Mouse Wheel** (while hovering): Fine-adjusts `±5%`
- **Shift + Click**: Decreases volume (`-10%`)
