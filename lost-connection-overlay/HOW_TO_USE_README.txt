================================================================================
LOST CONNECTION FULLSCREEN OVERLAY (lost-connection-overlay)
HOW TO USE & INTEGRATION GUIDE
================================================================================

This self-contained folder provides a silent Fullscreen Lost Connection &
Weak-Internet Overlay ready to drop into any web app or HTML5/React game.

It automatically detects when the user loses internet or when connection ping
probes fail/slow down, and shows an instant (zero-transition, pre-mounted)
fullscreen overlay that can be made transparent so your app/game background
stays visible underneath.

--------------------------------------------------------------------------------
1. FOLDER CONTENTS
--------------------------------------------------------------------------------

  HOW_TO_USE_README.txt                 -> This plain-text integration & sizing guide.
  README.md                             -> Quick Markdown overview.
  lost-connection-overlay.js            -> Zero-dependency ES module monitoring
                                           online/offline status + heartbeat ping
                                           probes and rendering the fullscreen overlay.
  lost-connection-overlay.d.ts          -> TypeScript declarations.
  LostConnectionOverlay.tsx             -> Drop-in React component wrapper.
  lost-connection-sizing.js             -> Dedicated sizing code file for making
                                           the overlay content smaller or bigger.
  lost-connection-sizing.d.ts           -> TypeScript declarations for sizing.
  example.html                          -> Standalone runnable HTML demo.
  assets/trivia-rumble-arena-intro.mp4  -> Pre-cached silent MP4 video loop.
  assets/trivia-rumble-arena-intro.webm -> Pre-cached silent WebM video loop.
  assets/trivia-rumble-arena-poster.jpg -> High-res poster fallback image.

--------------------------------------------------------------------------------
2. OPTION A: ADD TO ANY VANILLA JS / HTML5 / PHASER / THREE.JS APP OR GAME
--------------------------------------------------------------------------------

Step 1: Copy the entire "lost-connection-overlay" folder into your project.

Step 2: Initialize createLostConnectionOverlay() in a <script type="module">:

  <script type="module">
    import { createLostConnectionOverlay } from './lost-connection-overlay/lost-connection-overlay.js';

    const lostConnection = createLostConnectionOverlay({
      format: 'auto',           // Adapts to Portrait Phone & Landscape Desktop
      scale: 1.0,               // Resize smaller or bigger (0.45 to 1.80)
      transparent: true,        // Transparent so background stays visible underneath
      backgroundOpacity: 0.94,  // Used when transparent is false (0.0 to 1.0)
      autoDetectNetwork: true,  // Monitors navigator.onLine, NetworkInfo & ping probes
      pingUrl: '/api/health',   // Optional: server ping endpoint (empty = same origin)
      pingIntervalMs: 10000,    // Background ping check interval when online (ms)
      retryIntervalMs: 4000,    // Retry interval when offline/poor connection (ms)
      onConnectionLost: ({ reason }) => {
        console.log('Connection issue detected:', reason);
      },
      onReconnect: ({ latencyMs }) => {
        console.log('Internet restored! Latency:', latencyMs, 'ms');
      },
    });
  </script>

Note for WebSocket / Multiplayer Games:
  You can also trigger the fullscreen overlay from WebSocket close events:

    socket.addEventListener('close', () => lostConnection.reportOffline());
    socket.addEventListener('open', () => lostConnection.reportOnline());

--------------------------------------------------------------------------------
3. OPTION B: ADD TO A REACT / VITE / NEXT.JS APP
--------------------------------------------------------------------------------

Step 1: Copy the "lost-connection-overlay" folder into your "src/" folder.

Step 2: Render <LostConnectionOverlay /> at the root of your app:

  import { LostConnectionOverlay } from './lost-connection-overlay/LostConnectionOverlay';
  import mp4Src from './lost-connection-overlay/assets/trivia-rumble-arena-intro.mp4';
  import webmSrc from './lost-connection-overlay/assets/trivia-rumble-arena-intro.webm';
  import posterSrc from './lost-connection-overlay/assets/trivia-rumble-arena-poster.jpg';

  export function App() {
    return (
      <>
        <LostConnectionOverlay
          mp4Src={mp4Src}
          webmSrc={webmSrc}
          posterSrc={posterSrc}
          scale={1.0}
          transparent={true}
          pingUrl="/api/health"
          autoDetectNetwork={true}
          allowDismiss={true}
        />
        <YourAppContent />
      </>
    );
  }

--------------------------------------------------------------------------------
4. TRANSPARENCY & CONTROLLER API (lost-connection-overlay.js)
--------------------------------------------------------------------------------

  const overlay = createLostConnectionOverlay(options);

  overlay.setTransparent(true)          -> Makes fullscreen overlay transparent
                                           so background stays visible underneath
  overlay.setBackgroundOpacity(0.5)     -> Sets semi-transparent backdrop (0..1)
  overlay.reportOffline()               -> Manually show Lost Connection immediately
  overlay.reportPoorConnection()        -> Manually show Poor Internet Connection
  overlay.reportOnline()                -> Clear manual state & hide overlay
  overlay.checkConnectionNow()          -> Trigger immediate ping probe (Promise)
  overlay.getState()                    -> Returns { visible, reason, mode: 'fullscreen',
                                           transparent, backgroundOpacity, online,
                                           networkQuality, latencyMs, sizing }
  overlay.destroy()                     -> Clean up timers, listeners & DOM

--------------------------------------------------------------------------------
5. HOW THE SIZING CODE FILE WORKS (lost-connection-sizing.js)
--------------------------------------------------------------------------------

The dedicated sizing file "lost-connection-sizing.js" keeps the component in
Fullscreen Overlay mode while allowing you to resize the overlay content smaller
or bigger cleanly without modifying detection logic.

5A. Making the Fullscreen Overlay Content Smaller or Bigger:

  Every `overlay` instance exposes `makeSmaller()`, `makeBigger()`,
  `setScale()`, `setDimensions()`, and `overlay.sizer`:

    overlay.makeSmaller(0.15);          // Shrinks overlay content by 15%
    overlay.makeBigger(0.15);           // Enlarges overlay content by 15%
    overlay.setScale(0.75);             // Sets 75% scale (range: 0.45x to 1.80x)
    overlay.setDimensions(720, 460);    // Sets exact pixel frame inside fullscreen

5B. Using lost-connection-sizing.js Directly (Standalone):

  import {
    applyLostConnectionSize,
    createLostConnectionSizer,
  } from './lost-connection-overlay/lost-connection-sizing.js';

  const sizer = createLostConnectionSizer(
    { root, backdrop, panel, videoWrap, videoEl, statusScrim },
    { format: 'auto', scale: 1.0 },
  );

  sizer.makeSmaller(0.15);          // Make 15% smaller
  sizer.makeBigger(0.15);           // Make 15% bigger
  sizer.setDimensions(640, 420);    // Custom inner frame dimensions

--------------------------------------------------------------------------------
6. RUNNING THE EXAMPLE LOCALLY
--------------------------------------------------------------------------------

Serve the folder with any static HTTP server (ES modules require HTTP):

  npx serve .
  (or: python3 -m http.server 8080)

Then open http://localhost:8080/example.html in your browser.
================================================================================
