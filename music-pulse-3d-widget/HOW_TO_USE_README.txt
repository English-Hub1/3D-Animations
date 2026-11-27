================================================================================
MUSIC PULSE 3D WIDGET - HOW TO USE & INTEGRATION GUIDE (SONGS APP & GAMES)
================================================================================

Thank you for using the Music Pulse 3D Widget.
This folder contains the living, audio-reactive 3D music glass tile and all
code required to embed it in any songs/music player app or browser game.

Its motion speed automatically depends on song loudness:
  * Quiet parts / paused  -> Calm, slow levitation (~0.28x speed)
  * Loud chorus / beat    -> Fast, energetic motion, bouncing note, spinning
                             orbit orb, glowing neon edges, and live equalizer!

--------------------------------------------------------------------------------
1. FOLDER CONTENTS
--------------------------------------------------------------------------------

  HOW_TO_USE_README.txt         -> This step-by-step plain-text guide.
  README.md                     -> Quick-reference Markdown guide.
  music-pulse-3d.js             -> Full Three.js 3D glass tile + Web Audio FFT
                                   loudness analyzer + 34 live equalizer bars.
  music-pulse-3d.d.ts           -> TypeScript definitions for music-pulse-3d.js.
  MusicPulse3DWidget.tsx        -> Drop-in React component wrapper.
  music-pulse-image-widget.js   -> Zero-dependency 2.5D audio-reactive version
                                   using assets/music-pulse-badge.jfif.
  music-pulse-image-widget.d.ts -> TypeScript types for the 2.5D image widget.
  music-pulse-sizing.js         -> Dedicated sizing helper for mini player
                                   buttons, album cards, and resizing.
  music-pulse-sizing.d.ts       -> TypeScript types for music-pulse-sizing.js.
  assets/music-pulse-badge.jfif -> Original 3D rendered music badge image asset.
  example.html                  -> Working demo supporting both Demo Song and
                                   uploading any .mp3 / .wav song file.


--------------------------------------------------------------------------------
2. HOW LOUDNESS CONTROLS MOTION SPEED
--------------------------------------------------------------------------------

Inside "music-pulse-3d.js", the built-in SongLoudnessEngine uses a Web Audio
API AnalyserNode (fftSize = 256) to measure real-time RMS loudness (0.0 to 1.0)
and 20 frequency spectrum bands on every animation frame:

  speedMultiplier = baseSpeed * (0.28 + smoothedLoudness * 2.65)

That dynamic speedMultiplier drives:
  1. Orbiting halo orb speed around the central neon ring
  2. 3D glass tile breathing tilt & levitation speed
  3. Central 3D double eighth-note (♫) beat bounce & glow
  4. 20 bottom equalizer bars + 14 side wing spectrum bars


--------------------------------------------------------------------------------
3. OPTION A: CONNECT TO AN <audio> ELEMENT IN A SONGS APP (VANILLA JS / HTML)
--------------------------------------------------------------------------------

Step 1: Copy the "music-pulse-3d-widget" folder into your songs app folder.

Step 2: Create a container <div> and your song <audio> player:

  <div id="song-visualizer" style="width: 340px; height: 340px;"></div>
  <audio id="song-player" src="/songs/track-01.mp3" controls crossorigin="anonymous"></audio>

  NOTE: If loading songs from another domain/CDN, keep crossorigin="anonymous"
  on the <audio> element with CORS headers enabled so Web Audio can analyze it.

Step 3: If you do not use npm/Vite, add Three.js via importmap in <head>:

  <script type="importmap">
    {
      "imports": {
        "three": "https://cdn.jsdelivr.net/npm/three@0.174.0/build/three.module.js",
        "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.174.0/examples/jsm/"
      }
    }
  </script>

Step 4: Mount the 3D visualizer and connect your <audio> player when it plays:

  <script type="module">
    import { createMusicPulse3DWidget } from './music-pulse-3d-widget/music-pulse-3d.js';

    const audioEl = document.getElementById('song-player');
    const visualizer = createMusicPulse3DWidget(document.getElementById('song-visualizer'), {
      baseSpeed: 1.0,            // Base speed multiplier (0.2 - 2.5)
      loudnessSensitivity: 1.2,  // How strongly loudness boosts speed & bars
      background: 'transparent', // Transparent so it sits cleanly over your app UI
      showStudioFloor: false,    // Hide studio floor inside app cards
      enableOrbit: true,
      onLoudness: (loudness, speedMultiplier) => {
        // Optional live readout: loudness is 0..1
      }
    });

    // Connect once on first user play (browsers require user gesture for AudioContext):
    audioEl.addEventListener('play', () => {
      visualizer.connectAudioElement(audioEl);
    }, { once: true });
  </script>


--------------------------------------------------------------------------------
4. OPTION B: ADD TO A REACT / NEXT.JS / VITE SONGS APP
--------------------------------------------------------------------------------

Step 1: Install Three.js:
  npm install three
  npm install -D @types/three   (if using TypeScript)

Step 2: Copy "music-pulse-3d-widget" into your "src/" folder.

Step 3: Pass your <audio> ref (or manual loudness state) to <MusicPulse3DWidget />:

  import { useRef, useState } from 'react';
  import { MusicPulse3DWidget } from './music-pulse-3d-widget/MusicPulse3DWidget';

  export function NowPlayingVisualizer() {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [connectedAudio, setConnectedAudio] = useState<HTMLAudioElement | null>(null);

    return (
      <div>
        <div style={{ width: 320, height: 320 }}>
          <MusicPulse3DWidget
            audioElement={connectedAudio}
            baseSpeed={1.0}
            loudnessSensitivity={1.2}
            background="transparent"
            showStudioFloor={false}
          />
        </div>
        <audio
          ref={audioRef}
          src="/my-song.mp3"
          controls
          onPlay={() => setConnectedAudio(audioRef.current)}
        />
      </div>
    );
  }


--------------------------------------------------------------------------------
5. OPTION C: CONNECT TO CUSTOM WEB AUDIO NODES, STREAMS, OR GAME AUDIO
--------------------------------------------------------------------------------

Method 1 — Connect any Web Audio API AudioNode (Howler, Tone.js, custom synth):
  visualizer.connectAudioNode(myMasterGainNode);

Method 2 — Connect a microphone or MediaStream:
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  visualizer.connectStream(stream);

Method 3 — Feed loudness manually from any game engine (0.0 to 1.0):
  // Call on every frame or audio tick:
  visualizer.setLoudness(currentTrackVolume); // e.g., 0.0 (silent) to 1.0 (peak)
  // Call visualizer.clearManualLoudness() to switch back to Web Audio FFT.


--------------------------------------------------------------------------------
6. OPTION D: ZERO-DEPENDENCY 2.5D IMAGE MODE (NO THREE.JS REQUIRED)
--------------------------------------------------------------------------------

If you prefer not to bundle Three.js, "music-pulse-image-widget.js" animates
"assets/music-pulse-badge.jfif" with loudness-driven speed, bounce, and glow:

  import { createMusicPulseImageWidget } from './music-pulse-3d-widget/music-pulse-image-widget.js';

  const imgViz = createMusicPulseImageWidget(document.getElementById('song-visualizer'), {
    imageSrc: './music-pulse-3d-widget/assets/music-pulse-badge.jfif',
    baseSpeed: 1.0,
    loudnessSensitivity: 1.2,
  });

  audioEl.addEventListener('play', () => imgViz.connectAudioElement(audioEl), { once: true });


--------------------------------------------------------------------------------
7. CONTROLLER API REFERENCE
--------------------------------------------------------------------------------

  visualizer.connectAudioElement(audioEl)   -> Hooks <audio>/<video> to FFT analyzer
  visualizer.connectAudioNode(node)         -> Hooks any Web Audio AudioNode
  visualizer.connectStream(mediaStream)     -> Hooks live MediaStream
  visualizer.setLoudness(level01)           -> Manual loudness override (0.0 - 1.0)
  visualizer.clearManualLoudness()          -> Return to live Web Audio analysis
  visualizer.setDemoSongPlaying(boolean)    -> Play/stop built-in dynamic demo track
  visualizer.setBaseSpeed(multiplier)       -> Set base speed (0.2 - 2.5)
  visualizer.setSensitivity(multiplier)     -> Set loudness reactivity (0.2 - 2.5)
  visualizer.setMasterVolume(percent)       -> Set built-in audio output level (0 - 100)
  visualizer.pulse()                        -> Trigger beat burst
  visualizer.resetCamera()                  -> Reset 3D camera angle
  visualizer.destroy()                      -> Clean up WebGL & AudioContext

Always call "visualizer.destroy()" when unmounting your player or changing scenes.


--------------------------------------------------------------------------------
8. SIZING FOR PLAYER BARS & APP SECTIONS (music-pulse-sizing.js)
--------------------------------------------------------------------------------

Use "music-pulse-sizing.js" to embed the Music Pulse 3D badge cleanly inside a
small mini-player button, a song card, or a large Now Playing view.

Available presets:
  * 'xs'   ->  76 x  76 px (mini player icon button)
  * 'sm'   -> 150 x 150 px (compact song card tile)
  * 'md'   -> 280 x 280 px (default Now Playing tile)
  * 'lg'   -> 420 x 420 px (large visualizer panel)
  * 'xl'   -> 560 x 560 px (hero stage)
  * 'full' -> 100% x 100% (fills parent container)

Example 1 — Fit inside a mini-player or song card:

  import { applyMusicPulse3DSize } from './music-pulse-3d-widget/music-pulse-sizing.js';
  import { createMusicPulse3DWidget } from './music-pulse-3d-widget/music-pulse-3d.js';

  const slot = document.getElementById('song-visualizer');
  applyMusicPulse3DSize(slot, 'sm'); // Or { width: 96, height: 96 } or 0.5
  createMusicPulse3DWidget(slot, { background: 'transparent', showStudioFloor: false });

Example 2 — Dynamically resize smaller or bigger:

  import { createMusicPulse3DSizer } from './music-pulse-3d-widget/music-pulse-sizing.js';

  const sizer = createMusicPulse3DSizer(slot, 'md');
  sizer.makeSmaller(0.25);       // Shrinks by 25%
  sizer.makeBigger(0.25);        // Enlarges by 25%
  sizer.setScale(0.6);           // 60% size
  sizer.setPreset('xs');         // Snap to mini-player button
  sizer.setDimensions(120, 120); // Exact pixel width & height


--------------------------------------------------------------------------------
9. RUNNING THE EXAMPLE LOCALLY
--------------------------------------------------------------------------------

Serve the folder over a local HTTP server:

  npx serve .
  (or: python3 -m http.server 8080)

Open http://localhost:8080/example.html, click "Play Demo Song" OR upload any
.mp3/.wav song file to watch the motion speed follow the song's loudness!
================================================================================
