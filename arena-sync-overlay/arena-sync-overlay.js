function resolveDefaultAsset(relativePath) {
  try {
    return new URL(relativePath, import.meta.url).href;
  } catch {
    return relativePath;
  }
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function computeStackFocalPosition(progress = 0) {
  const p = clamp01((progress - 0.28) / 0.22);
  const eased = p * p * (3 - 2 * p);
  const yPct = 34 + (50 - 34) * eased;
  return `50.0% ${yPct.toFixed(1)}%`;
}

const DEFAULT_STATUS_COPY = {
  loading: {
    title: 'Loading & Syncing App',
    subtitle: 'Preparing workspace assets and arena state in the background.',
    badge: 'Syncing',
  },
  syncing: {
    title: 'Background Sync in Progress',
    subtitle: 'Synchronizing latest data with the server.',
    badge: 'Syncing',
  },
  offline: {
    title: 'Connection Lost',
    subtitle: 'Your device appears to be offline. Waiting for internet to reconnect.',
    badge: 'Offline',
  },
  'poor-connection': {
    title: 'Poor Internet Connection',
    subtitle: 'Network is slow or unstable. Trying to restore a steady connection.',
    badge: 'Reconnecting',
  },
};

/**
 * Creates a self-contained Arena Intro Video Sync & Connection Overlay/Widget.
 * Automatically pops up:
 *  1. While the app is initially loading/booting (`showOnBoot: true`)
 *  2. While background sync tasks are active (`setSyncing` / `trackSync`)
 *  3. When the user loses internet (`offline` event / `navigator.onLine === false`)
 *  4. When the connection is unstable or failing probes (`poor-connection`)
 *
 * Preloads the `arena-intro-video` media into Blob memory while online so it
 * continues playing smoothly even when the user goes completely offline.
 */
export function createArenaSyncOverlay(options = {}) {
  const opts = {
    container: null, // Optional DOM container; defaults to document.body (fixed viewport)
    mp4Src: resolveDefaultAsset('./assets/trivia-rumble-arena-intro.mp4'),
    webmSrc: resolveDefaultAsset('./assets/trivia-rumble-arena-intro.webm'),
    posterSrc: resolveDefaultAsset('./assets/trivia-rumble-arena-poster.jpg'),
    mode: 'overlay', // 'overlay' | 'widget'
    format: 'auto', // 'auto' | 'desktop-landscape' | 'phone-portrait' | 'fullscreen'
    muted: true,
    volume: 75,
    playbackRate: 1.0,
    showOnBoot: true,
    autoReadyOnWindowLoad: false,
    minBootDurationMs: 1600,
    syncPopupDelayMs: 180,
    autoDetectNetwork: true,
    pingUrl: '', // Empty = same-origin HEAD probe when online
    pingIntervalMs: 12000,
    retryIntervalMs: 4000,
    pingTimeoutMs: 4500,
    slowPingThresholdMs: 2200,
    slowRttMs: 1200,
    minDownlinkMbps: 0.35,
    allowDismiss: false,
    showModeSwitch: false,
    zIndex: 9999,
    onStateChange: null,
    onReconnect: null,
    onConnectionLost: null,
    ...options,
  };

  const isCustomContainer = Boolean(opts.container);
  const hostParent =
    opts.container || (typeof document !== 'undefined' ? document.body : null);

  if (!hostParent) {
    throw new Error('createArenaSyncOverlay requires a browser DOM environment.');
  }

  let destroyed = false;
  let bootDone = !opts.showOnBoot;
  let bootStartedAt = Date.now();
  let bootTimer = 0;
  let syncDelayTimer = 0;
  let pingTimer = 0;
  let rafId = 0;

  let activeSyncCount = 0;
  let syncVisible = false;
  let customSyncTitle = '';
  let customSyncSubtitle = '';

  let manualReason = null; // 'loading' | 'syncing' | 'offline' | 'poor-connection' | null
  let simulatedState = null; // null | 'loading' | 'syncing' | 'offline' | 'poor-connection' | 'online'
  let dismissedForReason = null;

  let isOnline = typeof navigator !== 'undefined' ? navigator.onLine !== false : true;
  let networkQuality = 'good'; // 'good' | 'poor' | 'offline'
  let lastLatencyMs = null;
  let consecutiveFailures = 0;
  let consecutiveSlow = 0;
  let reconnectAttempts = 0;
  let isChecking = false;

  let currentMode = opts.mode === 'widget' ? 'widget' : 'overlay';
  let currentFormat = opts.format || 'auto';
  let currentMuted = Boolean(opts.muted);
  let wasVisible = false;
  let lastVisibleReason = null;

  const listeners = new Set();

  // Blob cache so video & poster keep playing even after complete internet loss
  const cachedMedia = {
    mp4Url: null,
    webmUrl: null,
    posterUrl: null,
    objectUrls: [],
  };

  async function preloadUrlToBlob(url) {
    if (!url || typeof fetch !== 'function' || typeof URL === 'undefined') return null;
    try {
      const res = await fetch(url, { cache: 'force-cache' });
      if (!res.ok) return null;
      const blob = await res.blob();
      const objUrl = URL.createObjectURL(blob);
      cachedMedia.objectUrls.push(objUrl);
      return objUrl;
    } catch {
      return null;
    }
  }

  async function preloadMediaAssets() {
    if (!isOnline) return;
    const [posterBlob, mp4Blob, webmBlob] = await Promise.all([
      preloadUrlToBlob(opts.posterSrc),
      preloadUrlToBlob(opts.mp4Src),
      preloadUrlToBlob(opts.webmSrc),
    ]);
    if (destroyed) return;
    if (posterBlob) cachedMedia.posterUrl = posterBlob;
    if (mp4Blob) cachedMedia.mp4Url = mp4Blob;
    if (webmBlob) cachedMedia.webmUrl = webmBlob;
    if (posterBlob && videoEl && !videoEl.poster) {
      videoEl.poster = posterBlob;
    }
  }

  // Build root DOM
  const root = document.createElement('div');
  root.className = 'arena-sync-overlay-root';
  root.setAttribute('aria-live', 'polite');
  root.style.position = isCustomContainer ? 'absolute' : 'fixed';
  root.style.inset = '0';
  root.style.zIndex = String(opts.zIndex);
  root.style.pointerEvents = 'none';
  root.style.opacity = '0';
  root.style.visibility = 'hidden';
  root.style.transition =
    'opacity 240ms cubic-bezier(0.16, 1, 0.3, 1), visibility 240ms linear';
  root.style.fontFamily =
    '"DM Sans", "Outfit", system-ui, -apple-system, BlinkMacSystemFont, sans-serif';

  // Backdrop (only dimmed in overlay mode)
  const backdrop = document.createElement('div');
  backdrop.style.position = 'absolute';
  backdrop.style.inset = '0';
  backdrop.style.background =
    'radial-gradient(circle at 50% 42%, rgba(12, 22, 42, 0.92) 0%, rgba(4, 6, 13, 0.96) 75%)';
  backdrop.style.transition = 'opacity 240ms ease';
  root.appendChild(backdrop);

  // Card / Stage container
  const panel = document.createElement('div');
  panel.style.position = 'relative';
  panel.style.display = 'flex';
  panel.style.flexDirection = 'column';
  panel.style.overflow = 'hidden';
  panel.style.backgroundColor = '#04060d';
  panel.style.boxShadow = '0 28px 80px rgba(0, 0, 0, 0.85)';
  panel.style.transition =
    'transform 240ms cubic-bezier(0.16, 1, 0.3, 1), width 220ms ease, height 220ms ease, border-radius 220ms ease';
  root.appendChild(panel);

  // Video wrapper
  const videoWrap = document.createElement('div');
  videoWrap.style.position = 'relative';
  videoWrap.style.flex = '1 1 auto';
  videoWrap.style.minHeight = '0';
  videoWrap.style.width = '100%';
  videoWrap.style.overflow = 'hidden';
  videoWrap.style.backgroundColor = '#04060d';
  panel.appendChild(videoWrap);

  // Cosmic fallback poster layer behind video (zero broken frames if offline before cache)
  const fallbackLayer = document.createElement('div');
  fallbackLayer.style.position = 'absolute';
  fallbackLayer.style.inset = '0';
  fallbackLayer.style.display = 'flex';
  fallbackLayer.style.flexDirection = 'column';
  fallbackLayer.style.alignItems = 'center';
  fallbackLayer.style.justifyContent = 'center';
  fallbackLayer.style.background =
    'radial-gradient(circle at 50% 45%, rgba(14, 165, 233, 0.16) 0%, rgba(4, 6, 13, 1) 70%)';
  if (opts.posterSrc) {
    const posterImg = document.createElement('img');
    posterImg.src = opts.posterSrc;
    posterImg.alt = 'Arena Intro Video Poster';
    posterImg.referrerPolicy = 'no-referrer';
    posterImg.style.width = '100%';
    posterImg.style.height = '100%';
    posterImg.style.objectFit = 'cover';
    posterImg.style.opacity = '0.9';
    posterImg.onerror = () => {
      posterImg.style.display = 'none';
    };
    fallbackLayer.appendChild(posterImg);
  }
  videoWrap.appendChild(fallbackLayer);

  // Video element playing arena-intro-video
  const videoEl = document.createElement('video');
  videoEl.setAttribute('playsinline', '');
  videoEl.setAttribute('webkit-playsinline', '');
  videoEl.playsInline = true;
  videoEl.preload = 'auto';
  videoEl.autoplay = true;
  videoEl.loop = true;
  videoEl.defaultMuted = currentMuted;
  videoEl.muted = currentMuted;
  if (currentMuted) videoEl.setAttribute('muted', '');
  videoEl.volume = Math.max(0, Math.min(1, Number(opts.volume) / 100));
  videoEl.playbackRate = Math.max(0.25, Math.min(3.0, Number(opts.playbackRate) || 1));
  if (opts.posterSrc) videoEl.poster = opts.posterSrc;

  videoEl.style.position = 'relative';
  videoEl.style.zIndex = '1';
  videoEl.style.width = '100%';
  videoEl.style.height = '100%';
  videoEl.style.display = 'block';
  videoEl.style.objectFit = 'contain';
  videoEl.style.objectPosition = '50% 42%';
  videoWrap.appendChild(videoEl);

  function setVideoSources() {
    videoEl.innerHTML = '';
    const mp4 = cachedMedia.mp4Url || opts.mp4Src;
    const webm = cachedMedia.webmUrl || opts.webmSrc;
    if (mp4) {
      const s = document.createElement('source');
      s.src = mp4;
      s.type = 'video/mp4';
      videoEl.appendChild(s);
    }
    if (webm) {
      const s = document.createElement('source');
      s.src = webm;
      s.type = 'video/webm';
      videoEl.appendChild(s);
    }
    if (cachedMedia.posterUrl) {
      videoEl.poster = cachedMedia.posterUrl;
    }
    videoEl.load();
  }
  setVideoSources();

  // Top-right subtle controls inside video frame (Mute + optional Mode / Dismiss)
  const topActions = document.createElement('div');
  topActions.style.position = 'absolute';
  topActions.style.top = '12px';
  topActions.style.right = '12px';
  topActions.style.zIndex = '4';
  topActions.style.display = 'flex';
  topActions.style.alignItems = 'center';
  topActions.style.gap = '6px';
  videoWrap.appendChild(topActions);

  function createIconButton(text, ariaLabel) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = text;
    btn.setAttribute('aria-label', ariaLabel);
    btn.style.height = '32px';
    btn.style.padding = '0 10px';
    btn.style.borderRadius = '8px';
    btn.style.border = '1px solid rgba(255, 255, 255, 0.16)';
    btn.style.background = 'rgba(8, 12, 22, 0.78)';
    btn.style.color = '#e2e8f0';
    btn.style.fontSize = '12px';
    btn.style.fontWeight = '600';
    btn.style.cursor = 'pointer';
    btn.style.whiteSpace = 'nowrap';
    return btn;
  }

  const muteBtn = createIconButton(currentMuted ? 'Sound Off' : 'Sound On', 'Toggle video audio');
  muteBtn.addEventListener('click', () => {
    controller.setMuted(!currentMuted);
  });
  topActions.appendChild(muteBtn);

  let modeToggleBtn = null;
  if (opts.showModeSwitch) {
    modeToggleBtn = createIconButton(
      currentMode === 'overlay' ? 'Minimize' : 'Expand',
      'Toggle overlay size',
    );
    modeToggleBtn.addEventListener('click', () => {
      controller.setMode(currentMode === 'overlay' ? 'widget' : 'overlay');
    });
    topActions.appendChild(modeToggleBtn);
  }

  let dismissBtn = null;
  if (opts.allowDismiss) {
    dismissBtn = createIconButton('Hide', 'Hide overlay');
    dismissBtn.addEventListener('click', () => {
      dismissedForReason = computeActiveReason();
      syncVisibilityAndUI();
    });
    topActions.appendChild(dismissBtn);
  }

  // Measured contrast scrim + status HUD at bottom of video
  const statusScrim = document.createElement('div');
  statusScrim.style.position = 'relative';
  statusScrim.style.zIndex = '3';
  statusScrim.style.display = 'flex';
  statusScrim.style.flexWrap = 'wrap';
  statusScrim.style.alignItems = 'center';
  statusScrim.style.justifyContent = 'space-between';
  statusScrim.style.gap = '12px';
  statusScrim.style.padding = '14px 18px';
  statusScrim.style.background =
    'linear-gradient(180deg, rgba(6, 10, 20, 0.92) 0%, rgba(4, 6, 13, 0.98) 100%)';
  statusScrim.style.borderTop = '1px solid rgba(148, 163, 184, 0.14)';
  panel.appendChild(statusScrim);

  const statusLeft = document.createElement('div');
  statusLeft.style.display = 'flex';
  statusLeft.style.alignItems = 'center';
  statusLeft.style.gap = '12px';
  statusLeft.style.minWidth = '0';
  statusLeft.style.flex = '1 1 220px';
  statusScrim.appendChild(statusLeft);

  // SVG live status ring (no static decorative pulsing dots)
  const spinnerWrap = document.createElement('div');
  spinnerWrap.style.width = '34px';
  spinnerWrap.style.height = '34px';
  spinnerWrap.style.flexShrink = '0';
  spinnerWrap.style.display = 'flex';
  spinnerWrap.style.alignItems = 'center';
  spinnerWrap.style.justifyContent = 'center';
  spinnerWrap.style.borderRadius = '10px';
  spinnerWrap.style.background = 'rgba(56, 189, 248, 0.12)';
  spinnerWrap.style.border = '1px solid rgba(56, 189, 248, 0.32)';
  spinnerWrap.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"><animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="0.9s" repeatCount="indefinite"/></path></svg>`;
  statusLeft.appendChild(spinnerWrap);

  const textCol = document.createElement('div');
  textCol.style.minWidth = '0';
  textCol.style.flex = '1';
  statusLeft.appendChild(textCol);

  // Dynamic text block for loading / syncing
  const dynamicTextBlock = document.createElement('div');
  textCol.appendChild(dynamicTextBlock);

  const titleRow = document.createElement('div');
  titleRow.style.display = 'flex';
  titleRow.style.alignItems = 'center';
  titleRow.style.gap = '8px';
  titleRow.style.flexWrap = 'wrap';
  dynamicTextBlock.appendChild(titleRow);

  const titleEl = document.createElement('div');
  titleEl.style.fontSize = '14px';
  titleEl.style.fontWeight = '700';
  titleEl.style.color = '#f8fafc';
  titleEl.style.letterSpacing = '-0.01em';
  titleRow.appendChild(titleEl);

  const metaEl = document.createElement('span');
  metaEl.style.fontSize = '12px';
  metaEl.style.fontFamily = '"JetBrains Mono", ui-monospace, monospace';
  metaEl.style.fontVariantNumeric = 'tabular-nums';
  metaEl.style.color = '#38bdf8';
  titleRow.appendChild(metaEl);

  const subtitleEl = document.createElement('div');
  subtitleEl.style.marginTop = '2px';
  subtitleEl.style.fontSize = '12.5px';
  subtitleEl.style.color = '#94a3b8';
  subtitleEl.style.lineHeight = '1.4';
  dynamicTextBlock.appendChild(subtitleEl);

  // Pre-rendered static text block for Lost Connection (words already present in DOM, zero pop-up)
  const offlineTextBlock = document.createElement('div');
  offlineTextBlock.style.display = 'none';
  offlineTextBlock.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
      <div style="font-size:14px;font-weight:700;color:#f8fafc;letter-spacing:-0.01em;">Connection Lost</div>
      <span data-offline-meta style="font-size:12px;font-family:'JetBrains Mono',ui-monospace,monospace;font-variant-numeric:tabular-nums;color:#fb7185;">· Offline</span>
    </div>
    <div style="margin-top:2px;font-size:12.5px;color:#94a3b8;line-height:1.4;">Your device appears to be offline. Waiting for internet to reconnect.</div>
  `;
  textCol.appendChild(offlineTextBlock);
  const offlineMetaEl = offlineTextBlock.querySelector('[data-offline-meta]');

  // Pre-rendered static text block for Poor Connection (words already present in DOM, zero pop-up)
  const poorTextBlock = document.createElement('div');
  poorTextBlock.style.display = 'none';
  poorTextBlock.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
      <div style="font-size:14px;font-weight:700;color:#f8fafc;letter-spacing:-0.01em;">Poor Internet Connection</div>
      <span data-poor-meta style="font-size:12px;font-family:'JetBrains Mono',ui-monospace,monospace;font-variant-numeric:tabular-nums;color:#fbbf24;">· Reconnecting</span>
    </div>
    <div style="margin-top:2px;font-size:12.5px;color:#94a3b8;line-height:1.4;">Network is slow or unstable. Trying to restore a steady connection.</div>
  `;
  textCol.appendChild(poorTextBlock);
  const poorMetaEl = poorTextBlock.querySelector('[data-poor-meta]');

  const actionRight = document.createElement('div');
  actionRight.style.display = 'flex';
  actionRight.style.alignItems = 'center';
  actionRight.style.gap = '8px';
  actionRight.style.flexShrink = '0';
  statusScrim.appendChild(actionRight);

  const retryBtn = document.createElement('button');
  retryBtn.type = 'button';
  retryBtn.textContent = 'Retry Connection';
  retryBtn.style.height = '34px';
  retryBtn.style.padding = '0 14px';
  retryBtn.style.borderRadius = '8px';
  retryBtn.style.border = 'none';
  retryBtn.style.background = '#38bdf8';
  retryBtn.style.color = '#040914';
  retryBtn.style.fontSize = '12px';
  retryBtn.style.fontWeight = '700';
  retryBtn.style.cursor = 'pointer';
  retryBtn.style.whiteSpace = 'nowrap';
  retryBtn.style.display = 'none';
  retryBtn.addEventListener('click', () => {
    controller.checkConnectionNow();
  });
  actionRight.appendChild(retryBtn);

  // Bottom progress rail
  const progressRail = document.createElement('div');
  progressRail.style.position = 'relative';
  progressRail.style.height = '3px';
  progressRail.style.width = '100%';
  progressRail.style.background = 'rgba(148, 163, 184, 0.14)';
  progressRail.style.overflow = 'hidden';
  panel.appendChild(progressRail);

  const progressBar = document.createElement('div');
  progressBar.style.height = '100%';
  progressBar.style.width = '42%';
  progressBar.style.background = 'linear-gradient(90deg, #38bdf8, #818cf8)';
  progressBar.style.transformOrigin = 'left center';
  progressRail.appendChild(progressBar);

  // Keyframe animation for indeterminate bar (scoped via Web Animations API if available)
  let barAnimation = null;
  if (typeof progressBar.animate === 'function') {
    barAnimation = progressBar.animate(
      [
        { transform: 'translateX(-110%) scaleX(0.75)' },
        { transform: 'translateX(120%) scaleX(1.15)' },
        { transform: 'translateX(260%) scaleX(0.75)' },
      ],
      { duration: 1650, iterations: Infinity, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
    );
  }

  hostParent.appendChild(root);

  function resolveEffectiveFormat() {
    if (currentFormat !== 'auto') return currentFormat;
    const w = hostParent.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 1280);
    const h =
      hostParent.clientHeight || (typeof window !== 'undefined' ? window.innerHeight : 720);
    return h > w * 1.08 ? 'phone-portrait' : 'desktop-landscape';
  }

  function applyLayoutGeometry() {
    const effFormat = resolveEffectiveFormat();
    const isPhone = effFormat === 'phone-portrait' || effFormat === 'phone-portrait-fill';

    if (currentMode === 'widget') {
      backdrop.style.opacity = '0';
      backdrop.style.pointerEvents = 'none';
      root.style.display = 'flex';
      root.style.alignItems = 'flex-end';
      root.style.justifyContent = 'flex-end';
      root.style.padding = isPhone ? '12px' : '20px';

      panel.style.width = isPhone ? 'min(340px, calc(100% - 24px))' : 'min(410px, calc(100% - 32px))';
      panel.style.height = 'auto';
      panel.style.maxWidth = '100%';
      panel.style.maxHeight = 'calc(100% - 24px)';
      panel.style.borderRadius = '16px';
      panel.style.border = '1px solid rgba(56, 189, 248, 0.3)';
      videoWrap.style.aspectRatio = '16 / 9';
      videoEl.style.objectFit = 'cover';
      statusScrim.style.padding = '11px 14px';
    } else {
      backdrop.style.opacity = '1';
      backdrop.style.pointerEvents = 'auto';
      root.style.display = 'flex';
      root.style.alignItems = 'center';
      root.style.justifyContent = 'center';
      root.style.padding = effFormat === 'fullscreen' ? '0px' : isPhone ? '14px' : '28px';

      if (effFormat === 'fullscreen') {
        panel.style.width = '100%';
        panel.style.height = '100%';
        panel.style.borderRadius = '0px';
        panel.style.border = 'none';
        videoWrap.style.aspectRatio = 'auto';
        videoEl.style.objectFit = 'contain';
      } else if (isPhone) {
        panel.style.width = 'min(380px, 100%)';
        panel.style.height = 'min(660px, 100%)';
        panel.style.borderRadius = '22px';
        panel.style.border = '1px solid rgba(148, 163, 184, 0.24)';
        videoWrap.style.aspectRatio = '9 / 16';
        videoEl.style.objectFit = effFormat === 'phone-portrait-fill' ? 'cover' : 'contain';
      } else {
        panel.style.width = 'min(920px, 100%)';
        panel.style.height = 'auto';
        panel.style.maxHeight = 'min(620px, 100%)';
        panel.style.borderRadius = '18px';
        panel.style.border = '1px solid rgba(148, 163, 184, 0.24)';
        videoWrap.style.aspectRatio = '16 / 9';
        videoEl.style.objectFit = 'cover';
      }
      statusScrim.style.padding = '14px 18px';
    }
  }

  function computeActiveReason() {
    if (simulatedState) {
      return simulatedState === 'online' ? null : simulatedState;
    }
    if (manualReason) return manualReason;
    if (!isOnline || networkQuality === 'offline') return 'offline';
    if (networkQuality === 'poor') return 'poor-connection';
    if (!bootDone) return 'loading';
    if (syncVisible || activeSyncCount > 0) return 'syncing';
    return null;
  }

  function syncFocalLoop() {
    if (destroyed || !wasVisible) return;
    const dur = Number.isFinite(videoEl.duration) && videoEl.duration > 0 ? videoEl.duration : 6.5;
    const activeReason = computeActiveReason();
    // In lost/poor connection mode, keep video in the unified steady phase (>= 3.45s)
    // so the words TRIVIA RUMBLE ELITE & Connecting to the Arena are already there and never pop up from blank.
    if (activeReason === 'offline' || activeReason === 'poor-connection') {
      if (videoEl.currentTime < 3.45 || videoEl.currentTime >= dur - 0.12) {
        videoEl.currentTime = 3.45;
      }
    }
    const prog = videoEl.currentTime / dur;
    videoEl.style.objectPosition = computeStackFocalPosition(prog);
    rafId = requestAnimationFrame(syncFocalLoop);
  }

  function getSnapshot() {
    const reason = computeActiveReason();
    const visible = Boolean(reason && dismissedForReason !== reason);
    return {
      visible,
      reason,
      mode: currentMode,
      format: currentFormat,
      muted: currentMuted,
      online: isOnline,
      networkQuality,
      latencyMs: lastLatencyMs,
      reconnectAttempts,
      activeSyncCount,
      bootDone,
      simulatedState,
    };
  }

  function emitStateChange(snapshot) {
    for (const fn of listeners) {
      try {
        fn(snapshot);
      } catch {
        // Ignore subscriber error
      }
    }
    if (typeof opts.onStateChange === 'function') {
      opts.onStateChange(snapshot);
    }
  }

  function syncVisibilityAndUI() {
    if (destroyed) return;

    const reason = computeActiveReason();
    if (!reason) {
      dismissedForReason = null;
    }
    const shouldShow = Boolean(reason && dismissedForReason !== reason);
    const isConnectionIssue = reason === 'offline' || reason === 'poor-connection';
    const wasConnectionIssue =
      lastVisibleReason === 'offline' || lastVisibleReason === 'poor-connection';

    // Disable CSS transitions completely for lost/poor connection so there is no pop-up animation
    if (isConnectionIssue || (!shouldShow && wasConnectionIssue)) {
      root.style.transition = 'none';
      backdrop.style.transition = 'none';
      panel.style.transition = 'none';
    } else {
      root.style.transition =
        'opacity 240ms cubic-bezier(0.16, 1, 0.3, 1), visibility 240ms linear';
      backdrop.style.transition = 'opacity 240ms ease';
      panel.style.transition =
        'transform 240ms cubic-bezier(0.16, 1, 0.3, 1), width 220ms ease, height 220ms ease, border-radius 220ms ease';
    }

    applyLayoutGeometry();

    if (reason) {
      const copy = DEFAULT_STATUS_COPY[reason] || DEFAULT_STATUS_COPY.loading;
      const accent =
        reason === 'offline' ? '#fb7185' : reason === 'poor-connection' ? '#fbbf24' : '#38bdf8';

      if (reason === 'offline') {
        dynamicTextBlock.style.display = 'none';
        poorTextBlock.style.display = 'none';
        offlineTextBlock.style.display = 'block';
        if (offlineMetaEl) {
          offlineMetaEl.textContent =
            reconnectAttempts > 0 ? `· Offline · Attempt ${reconnectAttempts}` : '· Offline';
        }
      } else if (reason === 'poor-connection') {
        dynamicTextBlock.style.display = 'none';
        offlineTextBlock.style.display = 'none';
        poorTextBlock.style.display = 'block';
        if (poorMetaEl) {
          const parts = ['Reconnecting'];
          if (reconnectAttempts > 0) parts.push(`Attempt ${reconnectAttempts}`);
          if (lastLatencyMs !== null) parts.push(`${lastLatencyMs} ms`);
          poorMetaEl.textContent = `· ${parts.join(' · ')}`;
        }
      } else {
        offlineTextBlock.style.display = 'none';
        poorTextBlock.style.display = 'none';
        dynamicTextBlock.style.display = 'block';
        titleEl.textContent =
          reason === 'syncing' && customSyncTitle ? customSyncTitle : copy.title;
        subtitleEl.textContent =
          reason === 'syncing' && customSyncSubtitle ? customSyncSubtitle : copy.subtitle;
        metaEl.textContent = `· ${copy.badge}`;
        metaEl.style.color = accent;
      }

      spinnerWrap.style.background =
        reason === 'offline'
          ? 'rgba(251, 113, 133, 0.14)'
          : reason === 'poor-connection'
            ? 'rgba(251, 191, 36, 0.14)'
            : 'rgba(56, 189, 248, 0.12)';
      spinnerWrap.style.borderColor =
        reason === 'offline'
          ? 'rgba(251, 113, 133, 0.38)'
          : reason === 'poor-connection'
            ? 'rgba(251, 191, 36, 0.38)'
            : 'rgba(56, 189, 248, 0.32)';

      const svgPath = spinnerWrap.querySelector('svg');
      if (svgPath) svgPath.setAttribute('stroke', accent);

      progressBar.style.background =
        reason === 'offline'
          ? 'linear-gradient(90deg, #fb7185, #f59e0b)'
          : reason === 'poor-connection'
            ? 'linear-gradient(90deg, #fbbf24, #38bdf8)'
            : 'linear-gradient(90deg, #38bdf8, #818cf8)';

      retryBtn.style.display = isConnectionIssue ? 'inline-flex' : 'none';
      retryBtn.style.alignItems = 'center';
      retryBtn.textContent = isChecking ? 'Checking...' : 'Retry Connection';
      retryBtn.disabled = isChecking;
      retryBtn.style.opacity = isChecking ? '0.65' : '1';
    }

    if (shouldShow) {
      root.style.visibility = 'visible';
      root.style.opacity = '1';
      root.style.pointerEvents = currentMode === 'overlay' ? 'auto' : 'none';
      panel.style.pointerEvents = 'auto';
      panel.style.transform = isConnectionIssue ? 'none' : 'translateY(0) scale(1)';
      root.setAttribute('role', currentMode === 'overlay' ? 'dialog' : 'status');
      if (currentMode === 'overlay') {
        root.setAttribute('aria-modal', 'true');
      } else {
        root.removeAttribute('aria-modal');
      }

      const targetStartTime = isConnectionIssue ? 3.45 : 0;
      if (!wasVisible) {
        wasVisible = true;
        if (videoEl.readyState === 0 && (cachedMedia.mp4Url || opts.mp4Src)) {
          setVideoSources();
        }
        try {
          videoEl.currentTime = targetStartTime;
        } catch {
          // Seek deferred until metadata loads
        }
        videoEl.play().catch(() => {});
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(syncFocalLoop);
      } else if (isConnectionIssue && videoEl.currentTime < 3.45) {
        try {
          videoEl.currentTime = 3.45;
        } catch {
          // Ignore seek error before ready
        }
      }

      if (reason !== lastVisibleReason) {
        if (isConnectionIssue) {
          if (typeof opts.onConnectionLost === 'function') {
            opts.onConnectionLost({ reason, latencyMs: lastLatencyMs });
          }
        }
        lastVisibleReason = reason;
      }
    } else {
      root.style.opacity = '0';
      root.style.pointerEvents = 'none';
      panel.style.pointerEvents = 'none';
      panel.style.transform = wasConnectionIssue ? 'none' : 'translateY(8px) scale(0.985)';
      root.style.visibility = 'hidden';

      if (wasVisible) {
        const prevReason = lastVisibleReason;
        wasVisible = false;
        lastVisibleReason = null;
        cancelAnimationFrame(rafId);
        videoEl.pause();
        if (
          (prevReason === 'offline' || prevReason === 'poor-connection') &&
          typeof opts.onReconnect === 'function'
        ) {
          opts.onReconnect({ latencyMs: lastLatencyMs });
        }
      }
    }

    emitStateChange(getSnapshot());
  }

  // Network health monitor
  function evaluateNavigatorConnection() {
    if (typeof navigator === 'undefined') return;
    isOnline = navigator.onLine !== false;
    if (!isOnline) {
      networkQuality = 'offline';
      return;
    }

    const conn =
      navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn) {
      const slowType =
        conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g';
      const highRtt =
        typeof conn.rtt === 'number' && conn.rtt > 0 && conn.rtt >= opts.slowRttMs;
      const lowDownlink =
        typeof conn.downlink === 'number' &&
        conn.downlink > 0 &&
        conn.downlink <= opts.minDownlinkMbps;

      if (slowType || highRtt || lowDownlink) {
        networkQuality = 'poor';
        lastLatencyMs = typeof conn.rtt === 'number' && conn.rtt > 0 ? conn.rtt : lastLatencyMs;
        return;
      }
    }

    if (networkQuality === 'offline') {
      networkQuality = 'good';
    }
  }

  async function runConnectionProbe() {
    if (destroyed || !opts.autoDetectNetwork) return;
    evaluateNavigatorConnection();

    if (!isOnline) {
      reconnectAttempts += 1;
      syncVisibilityAndUI();
      scheduleNextProbe(opts.retryIntervalMs);
      return;
    }

    const targetUrl =
      opts.pingUrl ||
      (typeof window !== 'undefined' && window.location?.origin
        ? `${window.location.origin}/`
        : '');

    if (!targetUrl || typeof fetch !== 'function') {
      syncVisibilityAndUI();
      scheduleNextProbe(opts.pingIntervalMs);
      return;
    }

    isChecking = true;
    if (wasVisible) syncVisibilityAndUI();

    const abortCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = window.setTimeout(() => {
      abortCtrl?.abort();
    }, opts.pingTimeoutMs);

    const start = typeof performance !== 'undefined' ? performance.now() : Date.now();
    try {
      const sep = targetUrl.includes('?') ? '&' : '?';
      await fetch(`${targetUrl}${sep}_arena_ping=${Date.now()}`, {
        method: 'HEAD',
        cache: 'no-store',
        signal: abortCtrl?.signal,
      });
      window.clearTimeout(timeoutId);

      const elapsed = Math.round(
        (typeof performance !== 'undefined' ? performance.now() : Date.now()) - start,
      );
      lastLatencyMs = elapsed;
      consecutiveFailures = 0;

      if (elapsed >= opts.slowPingThresholdMs) {
        consecutiveSlow += 1;
        if (consecutiveSlow >= 2) {
          networkQuality = 'poor';
          reconnectAttempts += 1;
        }
      } else {
        consecutiveSlow = 0;
        evaluateNavigatorConnection();
        if (networkQuality !== 'offline' && !(typeof navigator.connection?.rtt === 'number' && navigator.connection.rtt >= opts.slowRttMs)) {
          networkQuality = 'good';
          reconnectAttempts = 0;
        }
      }
    } catch {
      window.clearTimeout(timeoutId);
      consecutiveFailures += 1;
      reconnectAttempts += 1;
      networkQuality = navigator.onLine === false ? 'offline' : 'poor';
      isOnline = navigator.onLine !== false;
    } finally {
      isChecking = false;
      syncVisibilityAndUI();
      const nextDelay =
        networkQuality === 'good' ? opts.pingIntervalMs : opts.retryIntervalMs;
      scheduleNextProbe(nextDelay);
    }
  }

  function scheduleNextProbe(delayMs) {
    window.clearTimeout(pingTimer);
    if (destroyed || !opts.autoDetectNetwork) return;
    pingTimer = window.setTimeout(runConnectionProbe, delayMs);
  }

  const handleOnline = () => {
    isOnline = true;
    consecutiveFailures = 0;
    networkQuality = 'good';
    evaluateNavigatorConnection();
    preloadMediaAssets();
    runConnectionProbe();
  };

  const handleOffline = () => {
    isOnline = false;
    networkQuality = 'offline';
    reconnectAttempts += 1;
    syncVisibilityAndUI();
    scheduleNextProbe(opts.retryIntervalMs);
  };

  const handleConnectionChange = () => {
    evaluateNavigatorConnection();
    syncVisibilityAndUI();
  };

  const handleResize = () => {
    if (wasVisible) applyLayoutGeometry();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && opts.allowDismiss && wasVisible) {
      dismissedForReason = computeActiveReason();
      syncVisibilityAndUI();
    }
  };

  if (typeof window !== 'undefined') {
    if (opts.autoDetectNetwork) {
      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);
      const conn =
        navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      conn?.addEventListener?.('change', handleConnectionChange);
    }
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
  }

  // Initial setup
  evaluateNavigatorConnection();
  preloadMediaAssets();
  syncVisibilityAndUI();

  if (opts.autoDetectNetwork) {
    scheduleNextProbe(opts.pingIntervalMs);
  }

  const markReadyInternal = () => {
    if (destroyed || bootDone) return;
    const elapsed = Date.now() - bootStartedAt;
    const remaining = Math.max(0, opts.minBootDurationMs - elapsed);
    window.clearTimeout(bootTimer);
    if (remaining === 0) {
      bootDone = true;
      syncVisibilityAndUI();
    } else {
      bootTimer = window.setTimeout(() => {
        bootDone = true;
        syncVisibilityAndUI();
      }, remaining);
    }
  };

  if (opts.autoReadyOnWindowLoad && typeof window !== 'undefined') {
    if (document.readyState === 'complete') {
      markReadyInternal();
    } else {
      window.addEventListener('load', markReadyInternal, { once: true });
    }
  }

  const controller = {
    element: root,
    videoElement: videoEl,
    show: (reason = 'loading', message) => {
      manualReason = reason;
      dismissedForReason = null;
      if (message) {
        customSyncSubtitle = message;
      }
      syncVisibilityAndUI();
    },
    hide: () => {
      manualReason = null;
      bootDone = true;
      syncVisible = false;
      activeSyncCount = 0;
      simulatedState = null;
      syncVisibilityAndUI();
    },
    markAppReady: () => {
      markReadyInternal();
    },
    restartBoot: () => {
      bootDone = false;
      bootStartedAt = Date.now();
      dismissedForReason = null;
      syncVisibilityAndUI();
    },
    setSyncing: (active, titleOrMessage, subtitle) => {
      window.clearTimeout(syncDelayTimer);
      if (active) {
        activeSyncCount = Math.max(1, activeSyncCount);
        if (titleOrMessage) customSyncTitle = titleOrMessage;
        if (subtitle) customSyncSubtitle = subtitle;
        dismissedForReason = null;
        if (opts.syncPopupDelayMs <= 0) {
          syncVisible = true;
          syncVisibilityAndUI();
        } else {
          syncDelayTimer = window.setTimeout(() => {
            if (activeSyncCount > 0) {
              syncVisible = true;
              syncVisibilityAndUI();
            }
          }, opts.syncPopupDelayMs);
        }
      } else {
        activeSyncCount = 0;
        syncVisible = false;
        customSyncTitle = '';
        customSyncSubtitle = '';
        syncVisibilityAndUI();
      }
    },
    trackSync: async (promise, title = 'Syncing Background Data', subtitle) => {
      activeSyncCount += 1;
      if (title) customSyncTitle = title;
      if (subtitle) customSyncSubtitle = subtitle;
      dismissedForReason = null;
      if (opts.syncPopupDelayMs <= 0) {
        syncVisible = true;
        syncVisibilityAndUI();
      } else if (!syncDelayTimer) {
        syncDelayTimer = window.setTimeout(() => {
          syncDelayTimer = 0;
          if (activeSyncCount > 0) {
            syncVisible = true;
            syncVisibilityAndUI();
          }
        }, opts.syncPopupDelayMs);
      }

      try {
        return await promise;
      } finally {
        activeSyncCount = Math.max(0, activeSyncCount - 1);
        if (activeSyncCount === 0) {
          window.clearTimeout(syncDelayTimer);
          syncDelayTimer = 0;
          syncVisible = false;
          customSyncTitle = '';
          customSyncSubtitle = '';
        }
        syncVisibilityAndUI();
      }
    },
    checkConnectionNow: () => runConnectionProbe(),
    setSimulatedState: (state) => {
      simulatedState = state;
      dismissedForReason = null;
      if (state === 'poor-connection' && lastLatencyMs === null) {
        lastLatencyMs = 2480;
      }
      if (state === 'offline' || state === 'poor-connection') {
        reconnectAttempts = Math.max(1, reconnectAttempts);
      } else if (state === 'online' || state === null) {
        reconnectAttempts = 0;
      }
      syncVisibilityAndUI();
    },
    setMode: (mode) => {
      currentMode = mode === 'widget' ? 'widget' : 'overlay';
      if (modeToggleBtn) {
        modeToggleBtn.textContent = currentMode === 'overlay' ? 'Minimize' : 'Expand';
      }
      syncVisibilityAndUI();
    },
    setFormat: (format) => {
      currentFormat = format || 'auto';
      syncVisibilityAndUI();
    },
    setMuted: (muted) => {
      currentMuted = Boolean(muted);
      videoEl.muted = currentMuted;
      muteBtn.textContent = currentMuted ? 'Sound Off' : 'Sound On';
      emitStateChange(getSnapshot());
    },
    getState: () => getSnapshot(),
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    destroy: () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(bootTimer);
      window.clearTimeout(syncDelayTimer);
      window.clearTimeout(pingTimer);
      barAnimation?.cancel();

      if (typeof window !== 'undefined') {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
        const conn =
          navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        conn?.removeEventListener?.('change', handleConnectionChange);
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('keydown', handleKeyDown);
      }

      videoEl.pause();
      videoEl.removeAttribute('src');
      videoEl.load();

      for (const objUrl of cachedMedia.objectUrls) {
        URL.revokeObjectURL(objUrl);
      }
      cachedMedia.objectUrls = [];

      listeners.clear();
      if (root.parentNode) {
        root.parentNode.removeChild(root);
      }
    },
  };

  return controller;
}
