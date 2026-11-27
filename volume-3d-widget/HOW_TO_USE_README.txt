================================================================================
VOLUME 3D CONTROL WIDGET - HOW TO USE & INTEGRATION GUIDE
================================================================================

Thank you for using the Volume 3D Control Widget.
This folder contains everything needed to embed the interactive 3D volume
badge into any web application, audio player, or browser game.

--------------------------------------------------------------------------------
1. FOLDER CONTENTS
--------------------------------------------------------------------------------

  HOW_TO_USE_README.txt   -> This step-by-step plain-text guide.
  README.md               -> Markdown quick-reference guide.
  volume-3d-control.js    -> Full interactive Three.js 3D hardware widget.
  volume-3d-control.d.ts  -> TypeScript types for volume-3d-control.js.
  Volume3DWidget.tsx      -> Drop-in React component wrapper.
  image-volume-widget.js  -> Zero-dependency 2.5D interactive image version
                             (uses assets/volume-badge.jfif, no Three.js needed).
  image-volume-widget.d.ts-> TypeScript types for image-volume-widget.js.
  volume-3d-sizing.js     -> Dedicated sizing helper for button/HUD presets and
                             making the 3D volume control smaller or bigger.
  volume-3d-sizing.d.ts   -> TypeScript types for volume-3d-sizing.js.
  assets/volume-badge.jfif-> High-resolution 3D volume badge image asset.
  example.html            -> Working standalone HTML demo page.


--------------------------------------------------------------------------------
2. HOW INTERACTION WORKS (CONTROLS)
--------------------------------------------------------------------------------

  When added to your app or game, users can control volume directly on the 3D
  object without needing extra sliders:

  * Click Main Large Blue Speaker   -> Increases volume (+10% by default)
  * Click Small Bottom Speaker      -> Decreases volume (-10% by default)
  * Click Wave Arc 1 (Inner)        -> Sets volume to 35% (or 0% if already 35%)
  * Click Wave Arc 2 (Middle)       -> Sets volume to 70% (or 35% if already 70%)
  * Click Wave Arc 3 (Outer)        -> Sets volume to 100% (or 70% if already 100%)
  * Click Base Plate Left / Right   -> Left half reduces (-10%), Right half increases (+10%)
  * Shift + Click anywhere on tile  -> Reduces volume (-10%)
  * Mouse Wheel over the 3D tile    -> Fine-adjusts volume (+/- 5%)
  * Drag with Mouse / Touch         -> Smoothly orbits the 3D camera around the badge


--------------------------------------------------------------------------------
3. OPTION A: ADD TO ANY VANILLA JS / HTML APP OR GAME (NO BUNDLER)
--------------------------------------------------------------------------------

Step 1: Copy the entire "volume-3d-widget" folder into your project's public or
        source directory (next to your index.html).

Step 2: Create a container element where the 3D volume control should appear
        (for example, inside your app toolbar or floating over your game HUD):

  <div id="volume-slot" style="width: 240px; height: 240px;"></div>

Step 3: If your project does not use npm/Vite, add Three.js via an importmap in
        your HTML <head>:

  <script type="importmap">
    {
      "imports": {
        "three": "https://cdn.jsdelivr.net/npm/three@0.174.0/build/three.module.js",
        "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.174.0/examples/jsm/"
      }
    }
  </script>

Step 4: Import and mount the widget in a <script type="module">:

  <script type="module">
    import { createVolume3DWidget } from './volume-3d-widget/volume-3d-control.js';

    const container = document.getElementById('volume-slot');

    const volumeControl = createVolume3DWidget(container, {
      initialVolume: 70,          // Starting percentage (0 - 100)
      step: 10,                   // Percentage step per click
      clickMode: 'smart',         // 'smart' | 'step-up' | 'cycle'
      background: 'transparent',  // Use 'transparent' to float over a game canvas
      showStudioFloor: false,     // Hide floor grid when floating in a HUD
      enableOrbit: true,          // Allow dragging to inspect 3D angle
      enableSoundFeedback: true,  // Plays soft audio feedback chime on click
      onChange: (percent, meta) => {
        console.log('New volume:', percent + '%', 'Muted:', meta.muted);

        // Connect to your app or game audio here (value between 0.0 and 1.0):
        const normalized = percent / 100;
        // Example 1: HTML5 <audio> or <video>
        // myAudioElement.volume = normalized;

        // Example 2: Web Audio API GainNode
        // masterGainNode.gain.setTargetAtTime(normalized, audioCtx.currentTime, 0.02);
      }
    });
  </script>


--------------------------------------------------------------------------------
4. OPTION B: ADD TO A BUNDLED APP OR GAME (VITE / WEBPACK / REACT / TYPESCRIPT)
--------------------------------------------------------------------------------

Step 1: Install Three.js in your project if you don't already have it:

  npm install three
  npm install -D @types/three   (only if using TypeScript)

Step 2: Copy the "volume-3d-widget" folder into your project's "src/" folder.

Step 3 (React / Next.js): Import and render <Volume3DWidget /> anywhere:

  import { useState } from 'react';
  import { Volume3DWidget } from './volume-3d-widget/Volume3DWidget';

  export function GameSettingsAudio() {
    const [volume, setVolume] = useState(70);

    return (
      <div style={{ width: 260, height: 260 }}>
        <Volume3DWidget
          value={volume}
          background="transparent"
          showStudioFloor={false}
          onChange={(percent) => {
            setVolume(percent);
            // Update your game or app audio engine:
            // soundManager.setVolume(percent / 100);
          }}
        />
      </div>
    );
  }

Step 3 (Vanilla JS / TypeScript with Vite):

  import { createVolume3DWidget } from './volume-3d-widget/volume-3d-control.js';

  const ctrl = createVolume3DWidget(document.getElementById('volume-hud'), {
    initialVolume: 80,
    background: 'transparent',
    showStudioFloor: false,
    onChange: (percent) => myAudioEngine.setVolume(percent / 100),
  });


--------------------------------------------------------------------------------
5. OPTION C: ADD TO SPECIFIC GAME ENGINES (PHASER, THREE.JS, PIXI, UNITY WEBGL)
--------------------------------------------------------------------------------

Because this widget renders inside any HTML <div> with transparent background
support, you can float it cleanly in the corner of any HTML5 game canvas:

  <div style="position: relative; width: 100vw; height: 100vh;">
    <canvas id="game-canvas"></canvas>
    <div id="hud-volume" style="position: absolute; top: 16px; right: 16px; width: 180px; height: 180px; z-index: 20;"></div>
  </div>

Then wire "onChange(percent)" to your game engine's audio API:

  * Phaser 3:
    onChange: (percent) => { game.sound.volume = percent / 100; }

  * Three.js AudioListener:
    onChange: (percent) => { listener.setMasterVolume(percent / 100); }

  * Howler.js:
    onChange: (percent) => { Howler.volume(percent / 100); }

  * Unity WebGL / Godot Web Export:
    Mount the <div> over the Unity/Godot <canvas> in your index.html shell and
    send the percentage to your engine via SendMessage / JS callback.


--------------------------------------------------------------------------------
6. OPTION D: ZERO-DEPENDENCY 2.5D IMAGE MODE (NO THREE.JS REQUIRED)
--------------------------------------------------------------------------------

If you want the exact original 3D image with clickable zones, perspective tilt,
and zero external libraries:

Step 1: Keep "image-volume-widget.js" and "assets/volume-badge.jfif" together.

Step 2: Import and mount:

  import { createImageVolumeWidget } from './volume-3d-widget/image-volume-widget.js';

  createImageVolumeWidget(document.getElementById('volume-slot'), {
    imageSrc: './volume-3d-widget/assets/volume-badge.jfif',
    initialVolume: 70,
    step: 10,
    enableSoundFeedback: true,
    onChange: (percent) => {
      myAudioElement.volume = percent / 100;
    },
  });


--------------------------------------------------------------------------------
7. PROGRAMMATIC CONTROLLER API & CLEANUP
--------------------------------------------------------------------------------

"createVolume3DWidget(...)" returns a controller object with these methods:

  ctrl.getVolume()                 -> Returns current volume (0 - 100)
  ctrl.isMuted()                   -> Returns true if volume is 0
  ctrl.setVolume(percent, sound?)  -> Sets volume (0 - 100); optional chime bool
  ctrl.increase(amount = 10)       -> Increases volume by amount
  ctrl.decrease(amount = 10)       -> Decreases volume by amount
  ctrl.toggleMute()                -> Toggles between 0% and last non-zero %
  ctrl.setClickMode(mode)          -> 'smart' | 'step-up' | 'cycle'
  ctrl.setAudioEnabled(boolean)    -> Enable/disable built-in click chimes
  ctrl.resetCamera()               -> Smoothly resets camera to default 3/4 angle
  ctrl.destroy()                   -> Cleans up WebGL resources & event listeners

Always call "ctrl.destroy()" when removing the widget from your UI or changing
game scenes to prevent GPU memory leaks.


--------------------------------------------------------------------------------
8. SIZING FOR BUTTONS & APP SECTIONS (volume-3d-sizing.js)
--------------------------------------------------------------------------------

Because you may drop Volume 3D into a compact toolbar button, a HUD corner, or
a larger settings card, use "volume-3d-sizing.js" to resize it cleanly without
distorting the 3D scene (the built-in ResizeObserver updates automatically).

Available presets:
  * 'xs'   ->  84 x  84 px (compact icon button)
  * 'sm'   -> 140 x 140 px (toolbar or HUD button)
  * 'md'   -> 240 x 240 px (default panel widget)
  * 'lg'   -> 360 x 360 px (featured settings card)
  * 'xl'   -> 500 x 500 px (large showcase)
  * 'full' -> 100% x 100% (fills parent container)

Example 1 — Apply a size preset or custom dimensions before mounting:

  import { applyVolume3DSize } from './volume-3d-widget/volume-3d-sizing.js';
  import { createVolume3DWidget } from './volume-3d-widget/volume-3d-control.js';

  const slot = document.getElementById('volume-slot');
  applyVolume3DSize(slot, 'sm'); // Or { width: 110, height: 110 } or 0.6
  createVolume3DWidget(slot, { background: 'transparent', showStudioFloor: false });

Example 2 — Dynamically make it smaller or bigger at runtime:

  import { createVolume3DSizer } from './volume-3d-widget/volume-3d-sizing.js';

  const sizer = createVolume3DSizer(slot, 'md');
  sizer.makeSmaller(0.25);      // Shrinks by 25%
  sizer.makeBigger(0.25);       // Enlarges by 25%
  sizer.setScale(0.5);          // Exact 0.5x scale (half size)
  sizer.setPreset('xs');        // Snap to mini button size
  sizer.setDimensions(96, 96);  // Exact pixel width & height


--------------------------------------------------------------------------------
9. RUNNING THE INCLUDED EXAMPLE LOCALLY
--------------------------------------------------------------------------------

Open a local static server inside the "volume-3d-widget" folder (ES modules
require HTTP rather than file:// URLs):

  npx serve .
  (or: python3 -m http.server 8080)

Then open http://localhost:8080/example.html in your browser.
================================================================================
