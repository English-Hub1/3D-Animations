# Arena Loading 3D Widget

Self-contained living 3D **"Connecting to the Arena"** loading widget featuring interlocking brushed champagne-gold and silver-platinum gyroscopic rings, swirling ice-blue cyan plasma shader aura, orbiting stardust sparks, customizable 3D metallic status text, optional progress tracking, a dedicated sizing helper (`arena-loading-sizing.js`), and a zero-dependency 2.5D image fallback.

## Quick Start

```html
<div id="arena-loading"></div>
<script type="module">
  import { applyArenaLoading3DSize } from './arena-loading-3d-widget/arena-loading-sizing.js';
  import { createArenaLoading3DWidget } from './arena-loading-3d-widget/arena-loading-3d.js';

  const slot = document.getElementById('arena-loading');
  applyArenaLoading3DSize(slot, 'md');

  const loader = createArenaLoading3DWidget(slot, {
    text: 'Connecting to the Arena',
    motionMode: 'gyro',
    background: 'transparent',
    showStudioFloor: false,
  });
</script>
```

See `HOW_TO_USE_README.txt` for complete React, Vanilla JS, Game Loading Screen, and `arena-loading-sizing.js` instructions.
