================================================================================
ARENA SYNC & CONNECTION OVERLAY (POWERED BY ARENA-INTRO-VIDEO)
HOW TO USE & INTEGRATION GUIDE
================================================================================

This self-contained folder turns the `arena-intro-video` (TRIVIA RUMBLE ELITE +
Connecting to the Arena) into an automatic loading, background-sync, and
internet-recovery overlay/widget for your app or game.

It automatically pops up when:
  1. Your app is still loading on startup (boot sequence)
  2. Your app is syncing data in the background (`trackSync` / `setSyncing`)
  3. The user loses internet connection (`offline` / `navigator.onLine === false`)
  4. The app isn't connecting well to the internet (high latency, failed
     heartbeat probe, or `2g` / `slow-2g` network degradation)

Crucially, it preloads the `arena-intro-video` MP4/WebM & poster into memory
while online so that when the user's internet drops, the video still plays
without failing!

--------------------------------------------------------------------------------
1. FOLDER CONTENTS
--------------------------------------------------------------------------------

  arena-sync-overlay.js              -> Zero-dependency ES module controller
  arena-sync-overlay.d.ts            -> TypeScript types
  ArenaSyncOverlay.tsx               -> Drop-in React component
  example.html                       -> Standalone demo page
  assets/trivia-rumble-arena-intro.mp4
  assets/trivia-rumble-arena-intro.webm
  assets/trivia-rumble-arena-poster.jpg

--------------------------------------------------------------------------------
2. OPTION A: REACT / VITE / NEXT.JS INTEGRATION
--------------------------------------------------------------------------------

Copy the `arena-sync-overlay` folder into `src/` and render `<ArenaSyncOverlay />`
at the root of your app:

  import { useEffect, useState } from 'react';
  import { ArenaSyncOverlay } from './arena-sync-overlay/ArenaSyncOverlay';
  import mp4Src from './arena-sync-overlay/assets/trivia-rumble-arena-intro.mp4';
  import webmSrc from './arena-sync-overlay/assets/trivia-rumble-arena-intro.webm';
  import posterSrc from './arena-sync-overlay/assets/trivia-rumble-arena-poster.jpg';

  export function App() {
    const [appReady, setAppReady] = useState(false);
    const [syncing, setSyncing] = useState(false);

    useEffect(() => {
      // Load initial data in the background, then mark app ready:
      loadInitialData().finally(() => setAppReady(true));
    }, []);

    return (
      <>
        <ArenaSyncOverlay
          mp4Src={mp4Src}
          webmSrc={webmSrc}
          posterSrc={posterSrc}
          appReady={appReady}
          syncing={syncing}
          mode="overlay"        // 'overlay' (full screen) or 'widget' (corner card)
          autoDetectNetwork     // Auto-pops up when offline or poor connection
        />
        <YourMainApp onSyncChange={setSyncing} />
      </>
    );
  }

--------------------------------------------------------------------------------
3. OPTION B: VANILLA JS / HTML5 GAME INTEGRATION
--------------------------------------------------------------------------------

  <script type="module">
    import { createArenaSyncOverlay } from './arena-sync-overlay/arena-sync-overlay.js';

    const syncOverlay = createArenaSyncOverlay({
      mode: 'overlay',          // 'overlay' or 'widget'
      format: 'auto',           // Adapts to Phone Portrait & Desktop automatically
      showOnBoot: true,         // Pops up while app initializes
      autoDetectNetwork: true,  // Pops up on offline or weak/failing internet
    });

    // When your app finishes initial loading:
    await initYourApp();
    syncOverlay.markAppReady();

    // Wrap any background API sync call so the overlay pops up if it takes >180ms:
    await syncOverlay.trackSync(
      fetch('/api/sync-scores'),
      'Syncing Arena Scores',
      'Updating live leaderboard...',
    );
  </script>

================================================================================
