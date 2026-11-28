================================================================================
ARENA LOADING 3D WIDGET - HOW TO USE & INTEGRATION GUIDE
================================================================================

Thank you for using the Arena Loading 3D Widget.
This self-contained folder contains the living, animated 3D "Connecting to the
Arena" loading emblem (interlocking brushed champagne-gold and silver-platinum
gyroscopic rings, swirling ice-blue cyan plasma aura, orbiting sparks, and 3D
metallic text) along with every code file needed to drop it into any app,
splash screen, lobby, or game.

--------------------------------------------------------------------------------
1. FOLDER CONTENTS
--------------------------------------------------------------------------------

  HOW_TO_USE_README.txt           -> This plain-text integration & sizing guide.
  README.md                       -> Quick-reference Markdown guide.
  arena-loading-3d.js             -> Full interactive Three.js 3D loading scene
                                     with 3 counter-rotating brushed-metal rings,
                                     cyan plasma GLSL shader, orbiting sparks,
                                     customizable 3D text, optional progress %,
                                     4 motion modes, and click energy surge.
  arena-loading-3d.d.ts           -> TypeScript types for arena-loading-3d.js.
  ArenaLoading3DWidget.tsx        -> Drop-in React component wrapper.
  arena-loading-image-widget.js   -> Zero-dependency 2.5D animated image widget
                                     using assets/arena-loading-badge.jfif with
                                     rotating cyan energy halo & parallax tilt
                                     (no Three.js required).
  arena-loading-image-widget.d.ts -> TypeScript types for the 2.5D image widget.
  arena-loading-sizing.js         -> Dedicated sizing code file for making this
                                     3D smaller or bigger or fitting it into any
                                     loading overlay, modal, or full-screen stage.
  arena-loading-sizing.d.ts       -> TypeScript types for the sizing file.
  assets/arena-loading-badge.jfif -> Original 3D "Connecting to the Arena" image.
  example.html                    -> Ready-to-run standalone HTML demo page.


--------------------------------------------------------------------------------
2. LIVING MOTION MODES & LOADING FEATURES
--------------------------------------------------------------------------------

  * 4 Continuous Living Motion Modes:
    - 'gyro'  : Smooth interlocking 3-axis gyroscopic ring rotation, subtle
                levitation, and swirling cyan plasma energy (default).
    - 'pulse' : Rhythmic harmonic energy heartbeat across the rings and aura.
    - 'warp'  : High-energy matchmaking spin with accelerated orbital rings.
    - 'tilt'  : Cursor-reactive 3D parallax tilt combined with live spinning
                rings so users can interact while waiting.

  * Dynamic Loading Text & Optional Progress Bar:
    - Defaults to "Connecting to the Arena".
    - Change the message live at any loading step using loader.setText('...').
    - Pass loader.setProgress(0..100) to show live % + glowing progress bar, or
      loader.setProgress(null) for clean indeterminate loading.


--------------------------------------------------------------------------------
3. OPTION A: ADD TO ANY VANILLA JS / HTML APP OR GAME (NO BUNDLER)
--------------------------------------------------------------------------------

Step 1: Copy the entire "arena-loading-3d-widget" folder into your project
        directory (next to index.html or inside your public/static folder).

Step 2: Add a loading container element where the 3D should appear:

  <div id="arena-loading" style="width: 480px; height: 288px;"></div>

Step 3: If you do not use npm/Vite, add Three.js via an importmap in <head>:

  <script type="importmap">
    {
      "imports": {
        "three": "https://cdn.jsdelivr.net/npm/three@0.174.0/build/three.module.js",
        "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.174.0/examples/jsm/"
      }
    }
  </script>

Step 4: Mount the living 3D loader inside a <script type="module">:

  <script type="module">
    import { createArenaLoading3DWidget } from './arena-loading-3d-widget/arena-loading-3d.js';

    const loader = createArenaLoading3DWidget(document.getElementById('arena-loading'), {
      text: 'Connecting to the Arena',
      progress: null,              // Optional 0..100 or null for infinite spin
      motionMode: 'gyro',          // 'gyro' | 'pulse' | 'warp' | 'tilt'
      speed: 1.0,                  // Animation speed (0.2 - 2.8)
      intensity: 1.0,              // Motion amplitude (0.2 - 2.2)
      background: '#060911',       // Or 'transparent' to float over your app/game
      showStudioFloor: true,       // Set false when background is 'transparent'
      showText: true,              // Show/hide the 3D text beneath the rings
      enableOrbit: true,           // Allow drag-to-orbit inspection
      enableSoundFeedback: true,   // Play crystalline chime when clicked/pulsed
      masterVolume: 75             // 0 - 100 audio level
    });

    // Example: Update status as your app or game finishes connecting:
    // loader.setText('Syncing Match Data...');
    // loader.setProgress(65);
    // loader.pulse(1.4);
  </script>


--------------------------------------------------------------------------------
4. OPTION B: ADD TO A BUNDLED APP OR GAME (REACT / VITE / NEXT.JS / TYPESCRIPT)
--------------------------------------------------------------------------------

Step 1: Install Three.js in your project if not already installed:

  npm install three
  npm install -D @types/three   (if using TypeScript)

Step 2: Copy the "arena-loading-3d-widget" folder into your "src/" folder.

Step 3 (React / Next.js): Render <ArenaLoading3DWidget /> inside any loading
                          screen or splash overlay:

  import { ArenaLoading3DWidget } from './arena-loading-3d-widget/ArenaLoading3DWidget';

  export function MatchmakingScreen({ progress }: { progress?: number }) {
    return (
      <div style={{ width: '100vw', height: '100vh', background: '#060911' }}>
        <ArenaLoading3DWidget
          text="Connecting to the Arena"
          progress={progress ?? null}
          motionMode="gyro"
          background="#060911"
          showStudioFloor={true}
        />
      </div>
    );
  }


--------------------------------------------------------------------------------
5. OPTION C: ADD TO ANY GAME LOADING OVERLAY (PHASER, THREE.JS, UNITY, GODOT)
--------------------------------------------------------------------------------

Mount the widget inside a full-screen or centered overlay <div> above your game
canvas while assets, shaders, or multiplayer rooms load, then call destroy()
once ready:

  <div id="loading-overlay" style="position: fixed; inset: 0; z-index: 50; display: flex; align-items: center; justify-content: center; background: rgba(5, 8, 17, 0.92);">
    <div id="arena-loader-slot"></div>
  </div>

  <script type="module">
    import { applyArenaLoading3DSize } from './arena-loading-3d-widget/arena-loading-sizing.js';
    import { createArenaLoading3DWidget } from './arena-loading-3d-widget/arena-loading-3d.js';

    const slot = document.getElementById('arena-loader-slot');
    applyArenaLoading3DSize(slot, 'lg');

    const loader = createArenaLoading3DWidget(slot, {
      background: 'transparent',
      showStudioFloor: false,
      motionMode: 'gyro',
    });

    // When your game finishes loading:
    // loader.destroy();
    // document.getElementById('loading-overlay').remove();
  </script>


--------------------------------------------------------------------------------
6. OPTION D: ZERO-DEPENDENCY 2.5D IMAGE MODE (NO THREE.JS REQUIRED)
--------------------------------------------------------------------------------

If your project does not use Three.js, use "arena-loading-image-widget.js" with
"assets/arena-loading-badge.jfif". It animates the original image with a
rotating ice-blue plasma aura halo, metallic specular sweep, living 3D motion,
and cursor parallax tilt:

  import { createArenaLoadingImageWidget } from './arena-loading-3d-widget/arena-loading-image-widget.js';

  const imgLoader = createArenaLoadingImageWidget(document.getElementById('arena-loading'), {
    imageSrc: './arena-loading-3d-widget/assets/arena-loading-badge.jfif',
    motionMode: 'gyro',
  });


--------------------------------------------------------------------------------
7. CONTROLLER API & CLEANUP
--------------------------------------------------------------------------------

"createArenaLoading3DWidget(...)" returns a controller with these methods:

  loader.setMotionMode(mode)     -> 'gyro' | 'pulse' | 'warp' | 'tilt'
  loader.setSpeed(multiplier)    -> Animation speed (0.2 - 2.8)
  loader.setIntensity(mult)      -> Motion amplitude (0.2 - 2.2)
  loader.setText(newText)        -> Update the 3D metallic text dynamically
  loader.setProgress(pctOrNull)  -> Set 0..100 progress bar, or null to hide
  loader.pulse(strength)         -> Fire an energetic cyan plasma surge + chime
  loader.setAudioEnabled(bool)   -> Enable/disable chime on click/pulse
  loader.setMasterVolume(pct)    -> Set audio level (0 - 100)
  loader.resetCamera()           -> Smoothly reset 3D orbit camera
  loader.destroy()               -> Clean up WebGL resources & listeners

Always call "loader.destroy()" when hiding or unmounting the loading screen.


--------------------------------------------------------------------------------
8. HOW THE SIZING FILE WORKS (arena-loading-sizing.js)
--------------------------------------------------------------------------------

The dedicated sizing file "arena-loading-sizing.js" controls the width and height
of the widget container so you can make this 3D smaller or bigger at any time
without writing manual CSS. Both the Three.js 3D widget and the 2.5D image
widget automatically detect container size changes via ResizeObserver and refit
cleanly.

Available Size Presets:
  * 'xs'   -> 180 x 112 px  (compact corner spinner or mini status badge)
  * 'sm'   -> 320 x 192 px  (dialog or card loading indicator)
  * 'md'   -> 480 x 288 px  (default balanced loading emblem)
  * 'lg'   -> 680 x 408 px  (featured splash screen or lobby overlay)
  * 'xl'   -> 920 x 552 px  (large hero loading stage)
  * 'full' -> 100% x 100%   (fills its parent container or full-screen overlay)

Method 1 — Set an initial size with "applyArenaLoading3DSize(container, size)":

  import { applyArenaLoading3DSize } from './arena-loading-3d-widget/arena-loading-sizing.js';
  import { createArenaLoading3DWidget } from './arena-loading-3d-widget/arena-loading-3d.js';

  const slot = document.getElementById('arena-loading');

  // Option A: Use a preset name ('xs', 'sm', 'md', 'lg', 'xl', 'full')
  applyArenaLoading3DSize(slot, 'sm');

  // Option B: Use a scale number (e.g., 0.6 = smaller, 1.5 = bigger)
  applyArenaLoading3DSize(slot, 0.75);

  // Option C: Pass custom pixel dimensions
  applyArenaLoading3DSize(slot, { width: 540, height: 324 });

  // Then mount the 3D widget inside the sized slot:
  createArenaLoading3DWidget(slot);

Method 2 — Resize smaller or bigger dynamically at runtime with
           "createArenaLoading3DSizer(container, initialSize)":

  import { createArenaLoading3DSizer } from './arena-loading-3d-widget/arena-loading-sizing.js';

  const sizer = createArenaLoading3DSizer(slot, 'md');

  // Make it smaller or bigger in steps (default step is 0.2 = 20%):
  sizer.makeSmaller(0.2);        // Shrinks container by 20% (min scale 0.25x)
  sizer.makeBigger(0.2);         // Enlarges container by 20% (max scale 3.0x)

  // Jump to an exact scale, preset, or pixel dimensions:
  sizer.setScale(1.4);           // 1.4x bigger than initial size
  sizer.setPreset('xs');         // Switch to compact 180x112 mini spinner
  sizer.setDimensions(600, 360); // Set exact custom width & height in px
  console.log(sizer.getSize());  // Returns { width, height, scale, preset }


--------------------------------------------------------------------------------
9. RUNNING THE EXAMPLE LOCALLY
--------------------------------------------------------------------------------

Serve the folder over a local HTTP server (ES modules require HTTP):

  npx serve .
  (or: python3 -m http.server 8080)

Then open http://localhost:8080/example.html in your browser.
================================================================================
