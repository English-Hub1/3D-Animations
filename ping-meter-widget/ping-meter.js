import { createPingMeterSizer } from './ping-meter-sizing.js';

export function classifyPingQuality(latencyMs, online = true) {
  if (!online || latencyMs === null || !Number.isFinite(latencyMs)) {
    return 'offline';
  }
  if (latencyMs < 60) return 'excellent';
  if (latencyMs < 150) return 'good';
  if (latencyMs < 350) return 'fair';
  return 'poor';
}

const QUALITY_META = {
  excellent: { label: 'Excellent', bars: 4, colorDark: '#34d399', colorLight: '#059669' },
  good: { label: 'Good', bars: 3, colorDark: '#38bdf8', colorLight: '#0284c7' },
  fair: { label: 'Fair', bars: 2, colorDark: '#fbbf24', colorLight: '#d97706' },
  poor: { label: 'Poor', bars: 1, colorDark: '#fb7185', colorLight: '#dc2626' },
  offline: { label: 'Offline', bars: 0, colorDark: '#fb7185', colorLight: '#dc2626' },
};

/**
 * Creates a real-time Ping HUD Badge inside `container`.
 * Automatically measures live HTTP RTT ping continuously (no manual reset button),
 * supports transparent rendering, and can be sized and placed anywhere in any
 * section of an app or game via `ping-meter-sizing.js`.
 */
export function createPingMeter(container, options = {}) {
  if (!container) {
    throw new Error('createPingMeter requires a valid DOM container element.');
  }

  const opts = {
    pingUrl: '', // Empty = same-origin HEAD probe
    method: 'HEAD',
    intervalMs: 1000, // Real-time 1-second continuous probing
    timeoutMs: 3500,
    scale: 1.0,
    width: undefined,
    height: undefined,
    placement: 'inline',
    positionMode: undefined,
    offsetX: 16,
    offsetY: 16,
    zIndex: 50,
    theme: 'dark', // 'dark' | 'light' | 'transparent'
    transparent: false,
    backgroundOpacity: 0.94, // 0..1 when not fully transparent
    label: 'Network Ping',
    autoStart: true,
    simulatedPingMs: undefined, // number | 'offline' | null for UI testing
    onPing: null,
    onStatusChange: null,
    ...options,
  };

  let destroyed = false;
  let timerId = 0;
  let currentTheme = opts.theme === 'light' ? 'light' : 'dark';
  let isTransparent = opts.theme === 'transparent' || Boolean(opts.transparent);
  let bgOpacity = clampOpacity(
    opts.backgroundOpacity !== undefined ? opts.backgroundOpacity : 0.94,
  );
  let currentLabel = String(opts.label || 'Network Ping');
  let simulatedPing = opts.simulatedPingMs ?? null;
  let isMeasuring = false;

  let totalAttempts = 0;
  let currentPingMs = null;
  let lastQuality = null;

  function clampOpacity(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return 0.94;
    return Math.max(0, Math.min(1, n));
  }

  container.innerHTML = '';

  const badge = document.createElement('div');
  badge.className = 'ping-hud-badge';
  badge.style.fontFamily =
    '"DM Sans", "Outfit", system-ui, -apple-system, BlinkMacSystemFont, sans-serif';
  badge.style.display = 'flex';
  badge.style.alignItems = 'center';
  badge.style.justifyContent = 'space-between';
  badge.style.gap = '10px';
  badge.style.userSelect = 'none';
  badge.style.transition = 'background-color 160ms ease, border-color 160ms ease';
  container.appendChild(badge);

  const leftGroup = document.createElement('div');
  leftGroup.style.display = 'flex';
  leftGroup.style.alignItems = 'center';
  leftGroup.style.gap = '9px';
  leftGroup.style.minWidth = '0';
  badge.appendChild(leftGroup);

  // 4-bar signal strength HUD icon
  const signalSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  signalSvg.setAttribute('width', '20');
  signalSvg.setAttribute('height', '18');
  signalSvg.setAttribute('viewBox', '0 0 20 18');
  signalSvg.setAttribute('aria-hidden', 'true');
  signalSvg.style.flexShrink = '0';
  const barRects = [
    { x: 1, y: 12, w: 3.2, h: 5 },
    { x: 6, y: 9, w: 3.2, h: 8 },
    { x: 11, y: 5, w: 3.2, h: 12 },
    { x: 16, y: 1, w: 3.2, h: 16 },
  ].map((b) => {
    const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    r.setAttribute('x', String(b.x));
    r.setAttribute('y', String(b.y));
    r.setAttribute('width', String(b.w));
    r.setAttribute('height', String(b.h));
    r.setAttribute('rx', '1');
    signalSvg.appendChild(r);
    return r;
  });
  leftGroup.appendChild(signalSvg);

  const labelWrap = document.createElement('div');
  labelWrap.style.minWidth = '0';
  leftGroup.appendChild(labelWrap);

  const titleEl = document.createElement('div');
  titleEl.textContent = currentLabel;
  titleEl.style.fontWeight = '700';
  titleEl.style.fontSize = '0.92em';
  titleEl.style.lineHeight = '1.2';
  titleEl.style.whiteSpace = 'nowrap';
  titleEl.style.overflow = 'hidden';
  titleEl.style.textOverflow = 'ellipsis';
  labelWrap.appendChild(titleEl);

  const qualityEl = document.createElement('div');
  qualityEl.style.fontSize = '0.78em';
  qualityEl.style.fontWeight = '600';
  qualityEl.style.lineHeight = '1.2';
  qualityEl.style.marginTop = '2px';
  labelWrap.appendChild(qualityEl);

  const pingValueEl = document.createElement('div');
  pingValueEl.style.fontFamily = '"JetBrains Mono", ui-monospace, monospace';
  pingValueEl.style.fontVariantNumeric = 'tabular-nums';
  pingValueEl.style.fontWeight = '700';
  pingValueEl.style.fontSize = '1.15em';
  pingValueEl.style.letterSpacing = '-0.02em';
  pingValueEl.style.whiteSpace = 'nowrap';
  pingValueEl.style.flexShrink = '0';
  pingValueEl.textContent = '-- ms';
  badge.appendChild(pingValueEl);

  const sizer = createPingMeterSizer(container, badge, {
    scale: opts.scale,
    width: opts.width,
    height: opts.height,
    placement: opts.placement,
    positionMode: opts.positionMode,
    offsetX: opts.offsetX,
    offsetY: opts.offsetY,
    zIndex: opts.zIndex,
  });

  function applyThemeAndTransparency() {
    const isDarkTextBg = currentTheme === 'dark';
    const effectiveOpacity = isTransparent ? 0 : bgOpacity;

    if (effectiveOpacity <= 0.001) {
      badge.style.background = 'transparent';
      badge.style.border = '1px solid transparent';
      badge.style.boxShadow = 'none';
      badge.style.textShadow = isDarkTextBg
        ? '0 1px 4px rgba(0, 0, 0, 0.75)'
        : '0 1px 3px rgba(255, 255, 255, 0.75)';
    } else {
      badge.style.background = isDarkTextBg
        ? `rgba(15, 20, 32, ${effectiveOpacity.toFixed(2)})`
        : `rgba(255, 255, 255, ${effectiveOpacity.toFixed(2)})`;
      badge.style.border = isDarkTextBg
        ? `1px solid rgba(148, 163, 184, ${(0.22 * effectiveOpacity).toFixed(2)})`
        : `1px solid rgba(15, 23, 42, ${(0.14 * effectiveOpacity).toFixed(2)})`;
      badge.style.boxShadow = isDarkTextBg
        ? `0 12px 30px rgba(0, 0, 0, ${(0.42 * effectiveOpacity).toFixed(2)})`
        : `0 10px 24px rgba(15, 23, 42, ${(0.08 * effectiveOpacity).toFixed(2)})`;
      badge.style.textShadow = 'none';
    }

    titleEl.style.color = isDarkTextBg ? '#f8fafc' : '#0f172a';
  }

  function render() {
    applyThemeAndTransparency();
    const isDarkTextBg = currentTheme === 'dark';
    const isOnline =
      simulatedPing === 'offline'
        ? false
        : simulatedPing !== null
          ? true
          : typeof navigator !== 'undefined'
            ? navigator.onLine !== false
            : true;

    const isPending = totalAttempts === 0 && isOnline && currentPingMs === null;
    const quality = classifyPingQuality(currentPingMs, isOnline);
    const meta = QUALITY_META[quality];
    const accent = isPending
      ? isDarkTextBg
        ? '#38bdf8'
        : '#0284c7'
      : isDarkTextBg
        ? meta.colorDark
        : meta.colorLight;

    qualityEl.textContent = isPending ? 'Measuring...' : meta.label;
    qualityEl.style.color = accent;
    pingValueEl.style.color = accent;
    pingValueEl.textContent = isPending
      ? '-- ms'
      : quality === 'offline' || currentPingMs === null
        ? 'Offline'
        : `${currentPingMs} ms`;

    const inactiveBar = isDarkTextBg ? 'rgba(148, 163, 184, 0.28)' : 'rgba(15, 23, 42, 0.18)';
    const activeBars = isPending ? 2 : meta.bars;
    barRects.forEach((rect, idx) => {
      rect.setAttribute('fill', idx < activeBars ? accent : inactiveBar);
    });

    if (!isPending && quality !== lastQuality) {
      lastQuality = quality;
      if (typeof opts.onStatusChange === 'function') {
        opts.onStatusChange(getSnapshot());
      }
    }
  }

  function recordSample(ms, ok) {
    totalAttempts += 1;
    currentPingMs = ok ? Math.max(1, Math.round(ms)) : null;
    render();
    if (typeof opts.onPing === 'function') {
      opts.onPing(getSnapshot());
    }
  }

  async function measureOnce() {
    if (destroyed || isMeasuring) return getSnapshot();

    if (simulatedPing !== null) {
      if (simulatedPing === 'offline') {
        recordSample(null, false);
      } else {
        const jitter = Math.round((Math.random() - 0.5) * 6);
        recordSample(Math.max(4, Number(simulatedPing) + jitter), true);
      }
      return getSnapshot();
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      recordSample(null, false);
      return getSnapshot();
    }

    const targetUrl =
      opts.pingUrl ||
      (typeof window !== 'undefined' && window.location?.origin
        ? `${window.location.origin}/`
        : '');

    if (!targetUrl || typeof fetch !== 'function') {
      return getSnapshot();
    }

    isMeasuring = true;
    const abortCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = window.setTimeout(() => abortCtrl?.abort(), opts.timeoutMs);
    const start = typeof performance !== 'undefined' ? performance.now() : Date.now();

    try {
      const sep = targetUrl.includes('?') ? '&' : '?';
      await fetch(`${targetUrl}${sep}_ping=${Date.now()}`, {
        method: opts.method,
        cache: 'no-store',
        signal: abortCtrl?.signal,
      });
      window.clearTimeout(timeoutId);
      const elapsed =
        (typeof performance !== 'undefined' ? performance.now() : Date.now()) - start;
      recordSample(elapsed, true);
    } catch {
      window.clearTimeout(timeoutId);
      recordSample(null, false);
    } finally {
      isMeasuring = false;
    }
    return getSnapshot();
  }

  function scheduleLoop() {
    window.clearTimeout(timerId);
    if (destroyed || !opts.autoStart) return;
    timerId = window.setTimeout(async () => {
      await measureOnce();
      scheduleLoop();
    }, Math.max(250, Number(opts.intervalMs) || 1000));
  }

  function getSnapshot() {
    const isOnline =
      simulatedPing === 'offline'
        ? false
        : simulatedPing !== null
          ? true
          : typeof navigator !== 'undefined'
            ? navigator.onLine !== false
            : true;
    return {
      pingMs: currentPingMs,
      quality: classifyPingQuality(currentPingMs, isOnline),
      online: isOnline,
      transparent: isTransparent,
      backgroundOpacity: isTransparent ? 0 : bgOpacity,
      sizing: sizer.getState(),
    };
  }

  const onOnline = () => measureOnce();
  const onOffline = () => recordSample(null, false);

  if (typeof window !== 'undefined') {
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
  }

  const controller = {
    sizer,
    pushSample: (ms, ok = true) => recordSample(ms, ok),
    setPingUrl: (url) => {
      opts.pingUrl = url || '';
    },
    setIntervalMs: (ms) => {
      opts.intervalMs = Math.max(250, Number(ms) || 1000);
      scheduleLoop();
    },
    setSimulatedPing: (val) => {
      simulatedPing = val;
      measureOnce();
    },
    setTheme: (theme) => {
      if (theme === 'transparent') {
        isTransparent = true;
      } else {
        currentTheme = theme === 'light' ? 'light' : 'dark';
      }
      render();
    },
    setTransparent: (transparent) => {
      isTransparent = Boolean(transparent);
      render();
    },
    setBackgroundOpacity: (opacity) => {
      bgOpacity = clampOpacity(opacity);
      if (bgOpacity > 0 && isTransparent) {
        isTransparent = false;
      }
      render();
    },
    setLabel: (label) => {
      currentLabel = String(label || 'Network Ping');
      titleEl.textContent = currentLabel;
    },
    setScale: (multiplier) => {
      const st = sizer.setScale(multiplier);
      render();
      return st;
    },
    makeSmaller: (step = 0.15) => {
      const st = sizer.makeSmaller(step);
      render();
      return st;
    },
    makeBigger: (step = 0.15) => {
      const st = sizer.makeBigger(step);
      render();
      return st;
    },
    setDimensions: (width, height) => {
      const st = sizer.setDimensions(width, height);
      render();
      return st;
    },
    setPlacement: (placement, positionMode, offsetX, offsetY) => {
      const st = sizer.setPlacement(placement, positionMode, offsetX, offsetY);
      render();
      return st;
    },
    getState: () => getSnapshot(),
    destroy: () => {
      destroyed = true;
      window.clearTimeout(timerId);
      if (typeof window !== 'undefined') {
        window.removeEventListener('online', onOnline);
        window.removeEventListener('offline', onOffline);
      }
      sizer.destroy();
      container.innerHTML = '';
    },
  };

  render();
  if (opts.autoStart) {
    measureOnce().then(scheduleLoop);
  }

  return controller;
}
