================================================================================
REAL-TIME PING HUD BADGE WIDGET (ping-meter-widget)
HOW TO USE & INTEGRATION GUIDE
================================================================================

This self-contained folder gives you a compact, real-time Ping HUD Badge that
automatically measures live network latency (in ms), supports transparent
backgrounds, and can be resized to any size and placed anywhere in any section
of an app or game.

--------------------------------------------------------------------------------
1. FOLDER CONTENTS
--------------------------------------------------------------------------------

  HOW_TO_USE_README.txt   -> This plain-text integration & sizing guide.
  README.md               -> Quick Markdown overview.
  ping-meter.js           -> Zero-dependency ES module measuring real-time ping
                             every 1 second and rendering the HUD Badge.
  ping-meter.d.ts         -> TypeScript type definitions for ping-meter.js.
  PingMeterWidget.tsx     -> Drop-in React component wrapper.
  ping-meter-sizing.js    -> Dedicated sizing & placement code file for resizing
                             smaller/bigger and positioning anywhere.
  ping-meter-sizing.d.ts  -> TypeScript type definitions for ping-meter-sizing.js.
  example.html            -> Standalone runnable HTML demo page.

--------------------------------------------------------------------------------
2. OPTION A: ADD TO ANY VANILLA JS / HTML5 / PHASER / THREE.JS APP OR GAME
--------------------------------------------------------------------------------

Step 1: Copy the entire "ping-meter-widget" folder into your project directory.

Step 2: Add a container <div> inside the section or root of your app/game:

  <div id="ping-hud"></div>

Step 3: Initialize createPingMeter() in a <script type="module">:

  <script type="module">
    import { createPingMeter } from './ping-meter-widget/ping-meter.js';

    const pingWidget = createPingMeter(document.getElementById('ping-hud'), {
      pingUrl: '/api/health',      // Optional: server URL (empty = same origin)
      intervalMs: 1000,            // Real-time measurement every 1 second
      theme: 'dark',               // 'dark' | 'light' | 'transparent'
      transparent: true,           // Make background transparent over game/UI
      scale: 0.9,                  // Any size multiplier (0.4 to 3.0)
      placement: 'top-right',      // Put anywhere: 'inline', 'top-left',
                                   // 'top-right', 'bottom-left', 'bottom-right',
                                   // 'top-center', 'bottom-center', 'center'
      positionMode: 'fixed',       // 'fixed' (screen), 'absolute' (section), or 'relative'
      label: 'Arena Ping',
    });
  </script>

Note for WebSocket / Multiplayer Games:
  If your game already measures WebSocket RTT (ping-pong frames), set
  `autoStart: false` and feed your own real-time RTT directly:

    const pingWidget = createPingMeter(el, { autoStart: false, transparent: true });
    pingWidget.pushSample(rttMs, true);
    // If a heartbeat times out:
    pingWidget.pushSample(null, false);

--------------------------------------------------------------------------------
3. OPTION B: ADD TO A REACT / VITE / NEXT.JS APP
--------------------------------------------------------------------------------

Step 1: Copy the "ping-meter-widget" folder into your "src/" folder.

Step 2: Render <PingMeterWidget /> inside any section, header, or game overlay:

  import { PingMeterWidget } from './ping-meter-widget/PingMeterWidget';

  export function GameSection() {
    return (
      <section className="relative h-screen w-full">
        <PingMeterWidget
          pingUrl="/api/ping"
          intervalMs={1000}
          scale={0.85}
          transparent={true}
          theme="dark"
          placement="top-right"
          positionMode="absolute"
          offsetX={16}
          offsetY={16}
          label="Arena Ping"
        />
      </section>
    );
  }

--------------------------------------------------------------------------------
4. TRANSPARENCY & REAL-TIME OPTIONS (ping-meter.js)
--------------------------------------------------------------------------------

  const meter = createPingMeter(container, options);

  * Real-Time Polling:
      `intervalMs` defaults to 1000 (1 second) and starts automatically.
      Change speed anytime with `meter.setIntervalMs(500)`.

  * Transparent Mode:
      Pass `transparent: true` (or `theme: 'transparent'`) to completely remove
      the card background, border, and shadow so the Ping HUD Badge floats cleanly
      over any canvas, map, video, or section.
      Toggle dynamically with:
        meter.setTransparent(true);
        meter.setBackgroundOpacity(0.5); // 0.0 (transparent) to 1.0 (solid)
        meter.setTheme('dark');          // 'dark' = light text, 'light' = dark text

  * Quality Thresholds:
      Excellent : < 60 ms
      Good      : 60 - 149 ms
      Fair      : 150 - 349 ms
      Poor      : >= 350 ms
      Offline   : Probe failed or navigator.onLine is false

--------------------------------------------------------------------------------
5. HOW THE SIZING & PLACEMENT FILE WORKS (ping-meter-sizing.js)
--------------------------------------------------------------------------------

The dedicated file "ping-meter-sizing.js" controls both the SIZE and PLACEMENT
of the Ping HUD Badge so you can resize it smaller or bigger and put it anywhere
in any section of your app or game without touching core measurement logic.

5A. Making the Widget Smaller or Bigger (Any Size):

  Every `meter` instance exposes `makeSmaller()`, `makeBigger()`, `setScale()`,
  and `setDimensions()`:

    meter.makeSmaller(0.15);          // Shrinks width, padding & font by 15%
    meter.makeBigger(0.15);           // Enlarges width, padding & font by 15%
    meter.setScale(0.65);             // Any scale from 0.40x (tiny) to 3.00x
    meter.setDimensions(170, 44);     // Exact pixel width & height
    meter.setDimensions('100%', 48);  // Fluid CSS width inside a sidebar/bar

5B. Putting the Widget Anywhere in Any Section:

  Use `setPlacement(placement, positionMode, offsetX, offsetY)`:

    // Pin to top-right corner of the whole app/game viewport:
    meter.setPlacement('top-right', 'fixed', 20, 20);

    // Pin to bottom-left corner of a specific <section style="position: relative">:
    meter.setPlacement('bottom-left', 'absolute', 12, 12);

    // Flow normally inside a navbar, scoreboard, or toolbar:
    meter.setPlacement('inline', 'relative');

    // Exact custom coordinates inside a section or screen:
    meter.setPlacement({ top: '72px', right: '24px' }, 'absolute');

  Supported `placement` values:
    'inline' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' |
    'top-center' | 'bottom-center' | 'center' | { top, right, bottom, left }

5C. Using ping-meter-sizing.js Directly (Standalone):

  import {
    applyPingMeterSize,
    createPingMeterSizer,
  } from './ping-meter-widget/ping-meter-sizing.js';

  const container = document.getElementById('ping-hud');

  // One-shot sizing & corner placement:
  applyPingMeterSize(container, null, {
    scale: 0.85,
    placement: 'bottom-right',
    positionMode: 'fixed',
    offsetX: 16,
    offsetY: 16,
  });

  // Or stateful sizer:
  const sizer = createPingMeterSizer(container, null, { scale: 1.0 });
  sizer.makeSmaller(0.2);
  sizer.makeBigger(0.2);
  sizer.setPlacement('top-left', 'absolute', 16, 16);

--------------------------------------------------------------------------------
6. RUNNING THE EXAMPLE LOCALLY
--------------------------------------------------------------------------------

Serve the folder with any static HTTP server (ES modules require HTTP):

  npx serve .
  (or: python3 -m http.server 8080)

Then open http://localhost:8080/example.html in your browser.
================================================================================
