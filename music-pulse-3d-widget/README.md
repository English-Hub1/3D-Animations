# Music Pulse 3D — Audio-Reactive Songs App Visualizer

An interactive, translucent 3D glass music tile whose motion speed, orbiting glow orb, pulsing music note, and 34 equalizer bars dynamically react in real time to song loudness via Web Audio API.

## Quick Start for Songs Apps

```js
import { createMusicPulse3DWidget } from './music-pulse-3d-widget/music-pulse-3d.js';

const visualizer = createMusicPulse3DWidget(document.getElementById('player-visual'), {
  baseSpeed: 1.0,
  loudnessSensitivity: 1.2,
  background: 'transparent',
  showStudioFloor: false,
  onLoudness: (loudness, speedMult) => {
    // loudness: 0.0 -> 1.0, speedMult: scales dynamically with song loudness
  },
});

// Connect directly to your songs app <audio> element:
const audioEl = document.querySelector('audio');
audioEl.addEventListener('play', () => visualizer.connectAudioElement(audioEl), { once: true });
```

See `HOW_TO_USE_README.txt` for complete integration steps for Vanilla JS, React, Web Audio API streams, manual loudness feeding, game HUDs, and Zero-Dependency 2.5D Image Mode.
