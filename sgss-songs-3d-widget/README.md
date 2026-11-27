# SGSS SONGS 3D Emblem Widget

A living, animated 3D hardware emblem featuring extruded metallic **SGSS SONGS** typography, wave/pulse/orbit motion modes, interactive letter ripples, and Web Audio chord feedback.

## Folder Contents

- `HOW_TO_USE_README.txt` — Detailed plain-text integration guide for apps and games.
- `sgss-songs-3d.js` — Full Three.js interactive animated 3D emblem module.
- `sgss-songs-3d.d.ts` — TypeScript type definitions.
- `SgssSongs3DWidget.tsx` — Drop-in React component wrapper.
- `sgss-songs-image-widget.js` — Zero-dependency 2.5D animated image widget using `assets/sgss-songs-badge.jfif`.
- `sgss-songs-image-widget.d.ts` — TypeScript definitions for the 2.5D image widget.
- `assets/sgss-songs-badge.jfif` — High-resolution 3D rendered SGSS SONGS badge image.
- `example.html` — Runnable standalone HTML demo.

## Quick Start (Vanilla JS / HTML5)

```js
import { createSgssSongs3DWidget } from './sgss-songs-3d-widget/sgss-songs-3d.js';

const emblem = createSgssSongs3DWidget(document.getElementById('logo-mount'), {
  motionMode: 'wave',         // 'wave' | 'pulse' | 'orbit'
  speed: 1.0,
  background: 'transparent',  // Transparent to float over any app header or game canvas
  showStudioFloor: false,
  onClick: (ev) => {
    console.log('Clicked letter:', ev.char);
  },
});
```

## Quick Start (React)

```tsx
import { SgssSongs3DWidget } from './sgss-songs-3d-widget/SgssSongs3DWidget';

export function HeaderEmblem() {
  return (
    <div style={{ width: 320, height: 220 }}>
      <SgssSongs3DWidget
        motionMode="wave"
        background="transparent"
        showStudioFloor={false}
      />
    </div>
  );
}
```
