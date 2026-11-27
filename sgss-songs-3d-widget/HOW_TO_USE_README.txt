================================================================================
SGSS SONGS 3D EMBLEM WIDGET - HOW TO USE & INTEGRATION GUIDE
================================================================================

Thank you for using the SGSS SONGS 3D Emblem Widget.
This folder contains the living, animated 3D SGSS SONGS logo/emblem and all
code required to add it to any web application, music player, or game.

--------------------------------------------------------------------------------
1. FOLDER CONTENTS
--------------------------------------------------------------------------------

  HOW_TO_USE_README.txt      -> This plain-text integration guide.
  README.md                  -> Quick-reference Markdown documentation.
  sgss-songs-3d.js           -> Full interactive Three.js 3D animated emblem
                                (procedural extruded SGSS SONGS letters, wave/
                                pulse/orbit motion, click ripples, synth audio).
  sgss-songs-3d.d.ts         -> TypeScript types for sgss-songs-3d.js.
  SgssSongs3DWidget.tsx      -> Drop-in React component wrapper.
  sgss-songs-image-widget.js -> Zero-dependency 2.5D animated image version
                                (uses assets/sgss-songs-badge.jfif with motion,
                                sheen sweep, and cursor tilt; no Three.js needed).
  sgss-songs-image-widget.d.ts -> TypeScript types for sgss-songs-image-widget.js.
  sgss-songs-sizing.js       -> Dedicated sizing helper for button/banner presets
                                and making SGSS SONGS 3D smaller or bigger.
  sgss-songs-sizing.d.ts     -> TypeScript types for sgss-songs-sizing.js.
  assets/sgss-songs-badge.jfif -> Original 3D SGSS SONGS image asset.
  example.html               -> Ready-to-run standalone HTML demo page.


--------------------------------------------------------------------------------
2. MOTION & INTERACTION FEATURES
--------------------------------------------------------------------------------

  * Continuous Living Motion:
    - 'wave'  : Letters rise, tilt, and shimmer in a musical cascade wave.
    - 'pulse' : Rhythmic heartbeat/bass pulse across the badge and typography.
    - 'orbit' : Graceful 3D figure-8 float with sweeping cyan light highlights.
  * Hover Any Letter:
    - Individual 3D letters lift forward and glow when hovered.
  * Click Anywhere on SGSS SONGS:
    - Triggers a kinetic shockwave ripple across all 9 letters and plays a
      harmonic synth chord via Web Audio API.
  * Drag with Mouse / Touch:
    - Smoothly orbits the camera around the 3D badge.


--------------------------------------------------------------------------------
3. OPTION A: ADD TO ANY VANILLA JS / HTML APP OR GAME (NO BUNDLER)
--------------------------------------------------------------------------------

Step 1: Copy the entire "sgss-songs-3d-widget" folder into your project folder
        (next to your index.html or inside your public/static folder).

Step 2: Add a container element where the 3D emblem should appear (e.g., on
        your music app landing page, splash screen, or game title menu):

  <div id="sgss-logo" style="width: 360px; height: 240px;"></div>

Step 3: If you do not use npm/Vite, add Three.js via an importmap in <head>:

  <script type="importmap">
    {
      "imports": {
        "three": "https://cdn.jsdelivr.net/npm/three@0.174.0/build/three.module.js",
        "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.174.0/examples/jsm/"
      }
    }
  </script>

Step 4: Mount the animated 3D emblem inside a <script type="module">:

  <script type="module">
    import { createSgssSongs3DWidget } from './sgss-songs-3d-widget/sgss-songs-3d.js';

    const emblem = createSgssSongs3DWidget(document.getElementById('sgss-logo'), {
      motionMode: 'wave',         // 'wave' | 'pulse' | 'orbit'
      speed: 1.0,                 // Animation speed multiplier (0.2 - 2.5)
      background: 'transparent',  // Use 'transparent' over custom app/game backgrounds
      showStudioFloor: false,     // Hide studio grid when overlaying on your UI
      enableOrbit: true,          // Allow user drag rotation
      enableSoundFeedback: true,  // Play musical chord on click
      masterVolume: 70,           // 0 - 100 audio level
      onClick: (event) => {
        console.log('SGSS SONGS clicked! Letter:', event.char);
        // Example: open song library, start playback, or start game
      }
    });
  </script>


--------------------------------------------------------------------------------
4. OPTION B: ADD TO A BUNDLED APP OR GAME (REACT / VITE / NEXT.JS / TYPESCRIPT)
--------------------------------------------------------------------------------

Step 1: Install Three.js in your project if not already installed:

  npm install three
  npm install -D @types/three   (if using TypeScript)

Step 2: Copy the "sgss-songs-3d-widget" folder into your "src/" directory.

Step 3 (React / Next.js): Render <SgssSongs3DWidget /> inside any screen:

  import { SgssSongs3DWidget } from './sgss-songs-3d-widget/SgssSongs3DWidget';

  export function AppTitleBanner() {
    return (
      <div style={{ width: '100%', height: 320 }}>
        <SgssSongs3DWidget
          motionMode="wave"
          speed={1.0}
          background="transparent"
          showStudioFloor={false}
          masterVolume={75}
          onClick={() => console.log('Open SGSS SONGS')}
        />
      </div>
    );
  }


--------------------------------------------------------------------------------
5. OPTION C: ADD TO ANY GAME HUD / TITLE SCREEN (PHASER, THREE.JS, UNITY, GODOT)
--------------------------------------------------------------------------------

Mount the widget in a transparent overlay <div> positioned above your game
canvas (great for animated title logos, music game headers, or splash screens):

  <div style="position: relative; width: 100vw; height: 100vh;">
    <canvas id="game-canvas"></canvas>
    <div
      id="sgss-title-overlay"
      style="position: absolute; top: 24px; left: 50%; transform: translateX(-50%); width: 340px; height: 210px; z-index: 20;"
    ></div>
  </div>

To sync the emblem's beat pulse with your game's music or trigger a ripple on
score events:

  emblem.pulse();                 // Fires a ripple wave across all letters
  emblem.setMotionMode('pulse');  // Switch to rhythmic bass pulse
  emblem.setGroovePlaying(true);  // Starts/stops built-in synth melody loop


--------------------------------------------------------------------------------
6. OPTION D: ZERO-DEPENDENCY 2.5D IMAGE MODE (NO THREE.JS REQUIRED)
--------------------------------------------------------------------------------

If your project does not use Three.js, use "sgss-songs-image-widget.js" with
"assets/sgss-songs-badge.jfif". It animates the original image with smooth
3D breathing motion, specular cyan sheen sweep, mouse-tilt parallax, and
click sound feedback:

  import { createSgssSongsImageWidget } from './sgss-songs-3d-widget/sgss-songs-image-widget.js';

  const badge = createSgssSongsImageWidget(document.getElementById('sgss-logo'), {
    imageSrc: './sgss-songs-3d-widget/assets/sgss-songs-badge.jfif',
    speed: 1.0,
    masterVolume: 70,
    enableSoundFeedback: true,
    onClick: () => console.log('Badge clicked!'),
  });


--------------------------------------------------------------------------------
7. CONTROLLER API & CLEANUP
--------------------------------------------------------------------------------

"createSgssSongs3DWidget(...)" returns a controller with these methods:

  emblem.setMotionMode(mode)      -> 'wave' | 'pulse' | 'orbit'
  emblem.setSpeed(multiplier)     -> Number from 0.2 to 2.5
  emblem.setAudioEnabled(bool)    -> Enable/disable click chord audio
  emblem.setMasterVolume(percent) -> Set audio level (0 - 100)
  emblem.setGroovePlaying(bool)   -> Start/stop built-in rhythmic groove loop
  emblem.pulse(letterIndex)       -> Programmatically trigger kinetic ripple
  emblem.resetCamera()            -> Smoothly reset camera angle
  emblem.destroy()                -> Clean up WebGL resources & listeners

Always call "emblem.destroy()" when unmounting or changing game scenes.


--------------------------------------------------------------------------------
8. SIZING FOR BUTTONS & APP SECTIONS (sgss-songs-sizing.js)
--------------------------------------------------------------------------------

Use "sgss-songs-sizing.js" whenever you want to place SGSS SONGS 3D inside a
navbar button, header slot, or large banner and make it smaller or bigger.

Available presets:
  * 'xs'   -> 120 x  78 px (compact nav button)
  * 'sm'   -> 200 x 130 px (header / sidebar button)
  * 'md'   -> 320 x 210 px (default section badge)
  * 'lg'   -> 460 x 300 px (featured banner)
  * 'xl'   -> 640 x 420 px (hero display)
  * 'full' -> 100% x 100% (fills parent container)

Example 1 — Fit inside a specific app section or button:

  import { applySgssSongs3DSize } from './sgss-songs-3d-widget/sgss-songs-sizing.js';
  import { createSgssSongs3DWidget } from './sgss-songs-3d-widget/sgss-songs-3d.js';

  const slot = document.getElementById('sgss-logo');
  applySgssSongs3DSize(slot, 'sm'); // Or { width: 180, height: 118 } or 0.7
  createSgssSongs3DWidget(slot, { background: 'transparent', showStudioFloor: false });

Example 2 — Dynamically resize smaller or bigger:

  import { createSgssSongs3DSizer } from './sgss-songs-3d-widget/sgss-songs-sizing.js';

  const sizer = createSgssSongs3DSizer(slot, 'md');
  sizer.makeSmaller(0.2);        // Shrinks by 20%
  sizer.makeBigger(0.2);         // Enlarges by 20%
  sizer.setScale(1.4);           // 1.4x larger
  sizer.setPreset('xs');         // Switch to compact button size
  sizer.setDimensions(240, 156); // Exact pixel width & height


--------------------------------------------------------------------------------
9. RUNNING THE EXAMPLE LOCALLY
--------------------------------------------------------------------------------

Serve the folder over a local HTTP server (ES modules require HTTP):

  npx serve .
  (or: python3 -m http.server 8080)

Then open http://localhost:8080/example.html in your browser.
================================================================================
