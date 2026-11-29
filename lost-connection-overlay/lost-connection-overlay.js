import { createLostConnectionSizer } from './lost-connection-sizing.js';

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

/**
 * Self-contained Fullscreen Lost Connection Overlay (silent, zero transitions,
 * words pre-mounted in DOM).
 * Supports transparent overlay rendering so the app or game background remains
 * visible behind the fullscreen overlay, and dynamic scaling via
 * `lost-connection-sizing.js`.
 */
export function createLostConnectionOverlay(options = {}) {
  const opts = {
    container: null, // Optional DOM container; defaults to document.body (fixed fullscreen)
    mp4Src: resolveDefaultAsset('./assets/trivia-rumble-arena-intro.mp4'),
    webmSrc: resolveDefaultAsset('./assets/trivia-rumble-arena-intro.webm'),
    posterSrc: resolveDefaultAsset('./assets/trivia-rumble-arena-poster.jpg'),
    format: 'auto', // 'auto' | 'desktop-landscape' | 'phone-portrait' | 'fullscreen'
    scale: 1.0,
    width: undefined,
    height: undefined,
    transparent: false,
    backgroundOpacity: 0.94, // 0..1 when not fully transparent
    playbackRate: 1.0,
    autoDetectNetwork: true,
    pingUrl: '', // Empty = same-origin HEAD heartbeat probe
    pingIntervalMs: 10000,
    retryIntervalMs: 4000,
    pingTimeoutMs: 4500,
    slowPingThresholdMs: 2200,
    slowRttMs: 1200,
    minDownlinkMbps: 0.35,
    allowDismiss: false,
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
    throw new Error('createLostConnectionOverlay requires a browser DOM environment.');
  }

  let destroyed = false;
  let pingTimer = 0;
  let rafId = 0;

  let manualReason = null; // 'offline' | 'poor-connection' | null
  let simulatedState = null; // null | 'offline' | 'poor-connection' | 'online'
  let dismissedForReason = null;

  let isOnline = typeof navigator !== 'undefined' ? navigator.onLine !== false : true;
  let networkQuality = isOnline ? 'good' : 'offline'; // 'good' | 'poor' | 'offline'
  let lastLatencyMs = null;
  let consecutiveSlow = 0;
  let reconnectAttempts = 0;
  let isChecking = false;

  let isTransparent = Boolean(opts.transparent);
  let bgOpacity = clamp01(
    opts.backgroundOpacity !== undefined ? Number(opts.backgroundOpacity) : 0.94,
  );
  if (!Number.isFinite(bgOpacity)) bgOpacity = 0.94;

  let wasVisible = false;
  let lastVisibleReason = null;

  const listeners = new Set();

  // Blob cache so video & poster keep playing even when offline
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

  // Build fullscreen overlay root DOM (zero transitions, zero sound)
  const root = document.createElement('div');
  root.className = 'lost-connection-overlay-root';
  root.setAttribute('aria-live', 'assertive');
  root.style.position = isCustomContainer ? 'absolute' : 'fixed';
  root.style.inset = '0';
  root.style.zIndex = String(opts.zIndex);
  root.style.pointerEvents = 'none';
  root.style.opacity = '0';
  root.style.visibility = 'hidden';
  root.style.transition = 'none';
  root.style.fontFamily =
    '"DM Sans", "Outfit", system-ui, -apple-system, BlinkMacSystemFont, sans-serif';

  const backdrop = document.createElement('div');
  backdrop.style.position = 'absolute';
  backdrop.style.inset = '0';
  backdrop.style.transition = 'none';
  root.appendChild(backdrop);

  const panel = document.createElement('div');
  panel.style.position = 'relative';
  panel.style.display = 'flex';
  panel.style.flexDirection = 'column';
  panel.style.overflow = 'hidden';
  panel.style.transition = 'none';
  root.appendChild(panel);

  const videoWrap = document.createElement('div');
  videoWrap.style.position = 'relative';
  videoWrap.style.flex = '1 1 auto';
  videoWrap.style.minHeight = '0';
  videoWrap.style.width = '100%';
  videoWrap.style.overflow = 'hidden';
  panel.appendChild(videoWrap);

  const fallbackLayer = document.createElement('div');
  fallbackLayer.style.position = 'absolute';
  fallbackLayer.style.inset = '0';
  fallbackLayer.style.display = 'flex';
  fallbackLayer.style.flexDirection = 'column';
  fallbackLayer.style.alignItems = 'center';
  fallbackLayer.style.justifyContent = 'center';
  if (opts.posterSrc) {
    const posterImg = document.createElement('img');
    posterImg.src = opts.posterSrc;
    posterImg.alt = 'Lost Connection Poster';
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

  // Silent video element (sound completely removed)
  const videoEl = document.createElement('video');
  videoEl.setAttribute('playsinline', '');
  videoEl.setAttribute('webkit-playsinline', '');
  videoEl.playsInline = true;
  videoEl.preload = 'auto';
  videoEl.autoplay = true;
  videoEl.loop = true;
  videoEl.defaultMuted = true;
  videoEl.muted = true;
  videoEl.setAttribute('muted', '');
  videoEl.volume = 0;
  videoEl.playbackRate = Math.max(0.25, Math.min(3.0, Number(opts.playbackRate) || 1));
  if (opts.posterSrc) videoEl.poster = opts.posterSrc;

  videoEl.style.position = 'relative';
  videoEl.style.zIndex = '1';
  videoEl.style.width = '100%';
  videoEl.style.height = '100%';
  videoEl.style.display = 'block';
  videoEl.style.objectFit = 'contain';
  videoEl.style.objectPosition = '50% 50%';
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

  // Optional top-right Hide button when allowDismiss is enabled
  let dismissBtn = null;
  if (opts.allowDismiss) {
    const topActions = document.createElement('div');
    topActions.style.position = 'absolute';
    topActions.style.top = '12px';
    topActions.style.right = '12px';
    topActions.style.zIndex = '4';
    videoWrap.appendChild(topActions);

    dismissBtn = document.createElement('button');
    dismissBtn.type = 'button';
    dismissBtn.textContent = 'Hide';
    dismissBtn.setAttribute('aria-label', 'Hide lost connection overlay');
    dismissBtn.style.height = '32px';
    dismissBtn.style.padding = '0 12px';
    dismissBtn.style.borderRadius = '8px';
    dismissBtn.style.border = '1px solid rgba(255, 255, 255, 0.2)';
    dismissBtn.style.background = 'rgba(8, 12, 22, 0.72)';
    dismissBtn.style.color = '#e2e8f0';
    dismissBtn.style.fontSize = '12px';
    dismissBtn.style.fontWeight = '600';
    dismissBtn.style.cursor = 'pointer';
    dismissBtn.style.whiteSpace = 'nowrap';
    topActions.appendChild(dismissBtn);
  }

  // Bottom status bar
  const statusScrim = document.createElement('div');
  statusScrim.style.position = 'relative';
  statusScrim.style.zIndex = '3';
  statusScrim.style.display = 'flex';
  statusScrim.style.flexWrap = 'wrap';
  statusScrim.style.alignItems = 'center';
  statusScrim.style.justifyContent = 'space-between';
  statusScrim.style.gap = '12px';
  statusScrim.style.padding = '14px 20px';
  panel.appendChild(statusScrim);

  const statusLeft = document.createElement('div');
  statusLeft.style.display = 'flex';
  statusLeft.style.alignItems = 'center';
  statusLeft.style.gap = '12px';
  statusLeft.style.minWidth = '0';
  statusLeft.style.flex = '1 1 220px';
  statusScrim.appendChild(statusLeft);

  const spinnerWrap = document.createElement('div');
  spinnerWrap.style.width = '34px';
  spinnerWrap.style.height = '34px';
  spinnerWrap.style.flexShrink = '0';
  spinnerWrap.style.display = 'flex';
  spinnerWrap.style.alignItems = 'center';
  spinnerWrap.style.justifyContent = 'center';
  spinnerWrap.style.borderRadius = '10px';
  spinnerWrap.style.background = 'rgba(251, 113, 133, 0.14)';
  spinnerWrap.style.border = '1px solid rgba(251, 113, 133, 0.38)';
  spinnerWrap.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fb7185" stroke-width="2.2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"><animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="0.9s" repeatCount="indefinite"/></path></svg>`;
  statusLeft.appendChild(spinnerWrap);

  const textCol = document.createElement('div');
  textCol.style.minWidth = '0';
  textCol.style.flex = '1';
  statusLeft.appendChild(textCol);

  // Pre-rendered static text block for Lost Connection (words already present in DOM, zero pop-up)
  const offlineTextBlock = document.createElement('div');
  offlineTextBlock.style.display = 'block';
  offlineTextBlock.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
      <div style="font-size:1.08em;font-weight:700;color:#f8fafc;letter-spacing:-0.01em;text-shadow:0 1px 4px rgba(0,0,0,0.8);">Connection Lost</div>
      <span data-offline-meta style="font-size:0.92em;font-family:'JetBrains Mono',ui-monospace,monospace;font-variant-numeric:tabular-nums;color:#fb7185;text-shadow:0 1px 4px rgba(0,0,0,0.8);">· Offline</span>
    </div>
    <div style="margin-top:2px;font-size:0.96em;color:#cbd5e1;line-height:1.4;text-shadow:0 1px 4px rgba(0,0,0,0.8);">Your device appears to be offline. Waiting for internet to reconnect.</div>
  `;
  textCol.appendChild(offlineTextBlock);
  const offlineMetaEl = offlineTextBlock.querySelector('[data-offline-meta]');

  // Pre-rendered static text block for Poor Connection (words already present in DOM, zero pop-up)
  const poorTextBlock = document.createElement('div');
  poorTextBlock.style.display = 'none';
  poorTextBlock.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
      <div style="font-size:1.08em;font-weight:700;color:#f8fafc;letter-spacing:-0.01em;text-shadow:0 1px 4px rgba(0,0,0,0.8);">Poor Internet Connection</div>
      <span data-poor-meta style="font-size:0.92em;font-family:'JetBrains Mono',ui-monospace,monospace;font-variant-numeric:tabular-nums;color:#fbbf24;text-shadow:0 1px 4px rgba(0,0,0,0.8);">· Reconnecting</span>
    </div>
    <div style="margin-top:2px;font-size:0.96em;color:#cbd5e1;line-height:1.4;text-shadow:0 1px 4px rgba(0,0,0,0.8);">Network is slow or unstable. Trying to restore a steady connection.</div>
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
  progressBar.style.background = 'linear-gradient(90deg, #fb7185, #f59e0b)';
  progressBar.style.transformOrigin = 'left center';
  progressRail.appendChild(progressBar);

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

  const sizer = createLostConnectionSizer(
    { root, backdrop, panel, videoWrap, videoEl, statusScrim, hostParent },
    {
      format: opts.format,
      scale: opts.scale,
      width: opts.width,
      height: opts.height,
    },
  );

  function applyTransparencyStyles() {
    const effectiveOpacity = isTransparent ? 0 : bgOpacity;

    if (effectiveOpacity <= 0.001) {
      backdrop.style.background = 'transparent';
      panel.style.backgroundColor = 'transparent';
      panel.style.boxShadow = 'none';
      videoWrap.style.backgroundColor = 'transparent';
      fallbackLayer.style.display = 'none';
      // Screen blend knocks out the dark video background so glowing text/rings float over the app/game background
      videoEl.style.mixBlendMode = 'screen';
      videoEl.style.opacity = '0.96';
      statusScrim.style.background = 'rgba(4, 6, 13, 0.24)';
      statusScrim.style.borderTop = '1px solid rgba(148, 163, 184, 0.12)';
    } else {
      backdrop.style.background = `radial-gradient(circle at 50% 42%, rgba(12, 22, 42, ${effectiveOpacity.toFixed(2)}) 0%, rgba(4, 6, 13, ${Math.min(1, effectiveOpacity + 0.04).toFixed(2)}) 75%)`;
      panel.style.backgroundColor = `rgba(4, 6, 13, ${effectiveOpacity.toFixed(2)})`;
      panel.style.boxShadow =
        effectiveOpacity > 0.3 ? '0 28px 80px rgba(0, 0, 0, 0.85)' : 'none';
      videoWrap.style.backgroundColor = `rgba(4, 6, 13, ${effectiveOpacity.toFixed(2)})`;
      fallbackLayer.style.display = effectiveOpacity > 0.75 ? 'flex' : 'none';
      fallbackLayer.style.background = `radial-gradient(circle at 50% 45%, rgba(251, 113, 133, 0.16) 0%, rgba(4, 6, 13, ${effectiveOpacity.toFixed(2)}) 70%)`;
      videoEl.style.mixBlendMode = effectiveOpacity < 0.85 ? 'screen' : 'normal';
      videoEl.style.opacity = String(Math.max(0.45, Math.min(1, effectiveOpacity + 0.15)));
      statusScrim.style.background = `linear-gradient(180deg, rgba(6, 10, 20, ${Math.min(0.95, effectiveOpacity).toFixed(2)}) 0%, rgba(4, 6, 13, ${Math.min(0.98, effectiveOpacity + 0.04).toFixed(2)}) 100%)`;
      statusScrim.style.borderTop = `1px solid rgba(148, 163, 184, ${(0.14 * effectiveOpacity).toFixed(2)})`;
    }
  }

  function computeActiveReason() {
    if (simulatedState) {
      return simulatedState === 'online' ? null : simulatedState;
    }
    if (manualReason) return manualReason;
    if (!isOnline || networkQuality === 'offline') return 'offline';
    if (networkQuality === 'poor') return 'poor-connection';
    return null;
  }

  function syncFocalLoop() {
    if (destroyed || !wasVisible) return;
    const dur = Number.isFinite(videoEl.duration) && videoEl.duration > 0 ? videoEl.duration : 6.5;
    // Keep video locked to its unified steady phase (>= 3.45s) so words are already there
    if (videoEl.currentTime < 3.45 || videoEl.currentTime >= dur - 0.12) {
      videoEl.currentTime = 3.45;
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
      mode: 'fullscreen',
      transparent: isTransparent,
      backgroundOpacity: isTransparent ? 0 : bgOpacity,
      online: isOnline,
      networkQuality,
      latencyMs: lastLatencyMs,
      reconnectAttempts,
      simulatedState,
      sizing: sizer.getState(),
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

    sizer.refresh();
    applyTransparencyStyles();

    if (reason) {
      const isPoor = reason === 'poor-connection';
      const accent = isPoor ? '#fbbf24' : '#fb7185';

      if (isPoor) {
        offlineTextBlock.style.display = 'none';
        poorTextBlock.style.display = 'block';
        if (poorMetaEl) {
          const parts = ['Reconnecting'];
          if (reconnectAttempts > 0) parts.push(`Attempt ${reconnectAttempts}`);
          if (lastLatencyMs !== null) parts.push(`${lastLatencyMs} ms`);
          poorMetaEl.textContent = `· ${parts.join(' · ')}`;
        }
      } else {
        poorTextBlock.style.display = 'none';
        offlineTextBlock.style.display = 'block';
        if (offlineMetaEl) {
          offlineMetaEl.textContent =
            reconnectAttempts > 0 ? `· Offline · Attempt ${reconnectAttempts}` : '· Offline';
        }
      }

      spinnerWrap.style.background = isPoor
        ? 'rgba(251, 191, 36, 0.14)'
        : 'rgba(251, 113, 133, 0.14)';
      spinnerWrap.style.borderColor = isPoor
        ? 'rgba(251, 191, 36, 0.38)'
        : 'rgba(251, 113, 133, 0.38)';
      const svgPath = spinnerWrap.querySelector('svg');
      if (svgPath) svgPath.setAttribute('stroke', accent);

      progressBar.style.background = isPoor
        ? 'linear-gradient(90deg, #fbbf24, #38bdf8)'
        : 'linear-gradient(90deg, #fb7185, #f59e0b)';

      retryBtn.textContent = isChecking ? 'Checking...' : 'Retry Connection';
      retryBtn.disabled = isChecking;
      retryBtn.style.opacity = isChecking ? '0.65' : '1';
    }

    if (shouldShow) {
      root.style.visibility = 'visible';
      root.style.opacity = '1';
      root.style.pointerEvents = 'auto';
      panel.style.pointerEvents = 'auto';
      backdrop.style.pointerEvents = isTransparent ? 'none' : 'auto';
      root.setAttribute('role', 'dialog');
      root.setAttribute('aria-modal', 'true');

      if (!wasVisible) {
        wasVisible = true;
        if (videoEl.readyState === 0 && (cachedMedia.mp4Url || opts.mp4Src)) {
          setVideoSources();
        }
        try {
          videoEl.currentTime = 3.45;
        } catch {
          // Seek deferred until metadata loads
        }
        videoEl.play().catch(() => {});
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(syncFocalLoop);
      } else if (videoEl.currentTime < 3.45) {
        try {
          videoEl.currentTime = 3.45;
        } catch {
          // Ignore seek error before ready
        }
      }

      if (reason !== lastVisibleReason) {
        if (typeof opts.onConnectionLost === 'function') {
          opts.onConnectionLost({ reason, latencyMs: lastLatencyMs });
        }
        lastVisibleReason = reason;
      }
    } else {
      root.style.opacity = '0';
      root.style.pointerEvents = 'none';
      panel.style.pointerEvents = 'none';
      backdrop.style.pointerEvents = 'none';
      root.style.visibility = 'hidden';

      if (wasVisible) {
        wasVisible = false;
        lastVisibleReason = null;
        cancelAnimationFrame(rafId);
        videoEl.pause();
        if (typeof opts.onReconnect === 'function') {
          opts.onReconnect({ latencyMs: lastLatencyMs });
        }
      }
    }

    emitStateChange(getSnapshot());
  }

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
      await fetch(`${targetUrl}${sep}_conn_ping=${Date.now()}`, {
        method: 'HEAD',
        cache: 'no-store',
        signal: abortCtrl?.signal,
      });
      window.clearTimeout(timeoutId);

      const elapsed = Math.round(
        (typeof performance !== 'undefined' ? performance.now() : Date.now()) - start,
      );
      lastLatencyMs = elapsed;

      if (elapsed >= opts.slowPingThresholdMs) {
        consecutiveSlow += 1;
        if (consecutiveSlow >= 2) {
          networkQuality = 'poor';
          reconnectAttempts += 1;
        }
      } else {
        consecutiveSlow = 0;
        evaluateNavigatorConnection();
        if (
          networkQuality !== 'offline' &&
          !(typeof navigator.connection?.rtt === 'number' && navigator.connection.rtt >= opts.slowRttMs)
        ) {
          networkQuality = 'good';
          reconnectAttempts = 0;
        }
      }
    } catch {
      window.clearTimeout(timeoutId);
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
    window.addEventListener('keydown', handleKeyDown);
  }

  const controller = {
    element: root,
    videoElement: videoEl,
    sizer,
    show: (reason = 'offline') => {
      manualReason = reason === 'poor-connection' ? 'poor-connection' : 'offline';
      dismissedForReason = null;
      syncVisibilityAndUI();
    },
    hide: () => {
      manualReason = null;
      simulatedState = null;
      syncVisibilityAndUI();
    },
    reportOffline: () => {
      manualReason = 'offline';
      dismissedForReason = null;
      syncVisibilityAndUI();
    },
    reportPoorConnection: () => {
      manualReason = 'poor-connection';
      dismissedForReason = null;
      syncVisibilityAndUI();
    },
    reportOnline: () => {
      manualReason = null;
      simulatedState = null;
      isOnline = true;
      networkQuality = 'good';
      reconnectAttempts = 0;
      syncVisibilityAndUI();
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
    setTransparent: (transparent) => {
      isTransparent = Boolean(transparent);
      syncVisibilityAndUI();
    },
    setBackgroundOpacity: (opacity) => {
      const n = clamp01(Number(opacity));
      bgOpacity = Number.isFinite(n) ? n : 0.94;
      if (bgOpacity > 0 && isTransparent) {
        isTransparent = false;
      }
      syncVisibilityAndUI();
    },
    setFormat: (format) => {
      sizer.setFormat(format);
      syncVisibilityAndUI();
    },
    setScale: (multiplier) => {
      const st = sizer.setScale(multiplier);
      syncVisibilityAndUI();
      return st;
    },
    makeSmaller: (step = 0.15) => {
      const st = sizer.makeSmaller(step);
      syncVisibilityAndUI();
      return st;
    },
    makeBigger: (step = 0.15) => {
      const st = sizer.makeBigger(step);
      syncVisibilityAndUI();
      return st;
    },
    setDimensions: (width, height) => {
      const st = sizer.setDimensions(width, height);
      syncVisibilityAndUI();
      return st;
    },
    getState: () => getSnapshot(),
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    destroy: () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(pingTimer);
      barAnimation?.cancel();
      sizer.destroy();

      if (typeof window !== 'undefined') {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
        const conn =
          navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        conn?.removeEventListener?.('change', handleConnectionChange);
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

  if (dismissBtn) {
    dismissBtn.addEventListener('click', () => {
      dismissedForReason = computeActiveReason();
      syncVisibilityAndUI();
    });
  }
  retryBtn.addEventListener('click', () => {
    controller.checkConnectionNow();
  });

  evaluateNavigatorConnection();
  preloadMediaAssets();
  syncVisibilityAndUI();

  if (opts.autoDetectNetwork) {
    scheduleNextProbe(opts.pingIntervalMs);
  }

  return controller;
}
