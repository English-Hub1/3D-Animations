/**
 * Dedicated Sizing Code File for the Lost Connection Fullscreen Overlay.
 * Keeps the overlay in Fullscreen Overlay mode while letting you resize its
 * content smaller or bigger (`makeSmaller`, `makeBigger`, `setScale`, or custom
 * dimensions) cleanly in any app or game.
 */

export const LOST_CONNECTION_FULLSCREEN = {
  label: 'Fullscreen Overlay',
  width: '100%',
  height: '100%',
  aspectRatio: 'auto',
  scale: 1.0,
};

function clampScale(val) {
  const num = Number(val);
  if (!Number.isFinite(num)) return 1;
  return Math.max(0.45, Math.min(1.8, num));
}

function formatCssLength(val) {
  if (typeof val === 'number' && Number.isFinite(val)) {
    return `${Math.max(180, Math.round(val))}px`;
  }
  if (typeof val === 'string' && val.trim().length > 0) {
    return val.trim();
  }
  return null;
}

export function resolveEffectiveLostConnectionFormat(format, hostParent) {
  if (format && format !== 'auto') return format;
  const w =
    (hostParent && hostParent.clientWidth) ||
    (typeof window !== 'undefined' ? window.innerWidth : 1280);
  const h =
    (hostParent && hostParent.clientHeight) ||
    (typeof window !== 'undefined' ? window.innerHeight : 720);
  return h > w * 1.08 ? 'phone-portrait' : 'desktop-landscape';
}

/**
 * Applies fullscreen overlay layout and scale/dimensions directly to the DOM
 * elements. Transitions are disabled so lost-connection states appear immediately.
 */
export function applyLostConnectionSize(elements, options = {}) {
  const { root, backdrop, panel, videoWrap, videoEl, statusScrim, hostParent } = elements || {};
  if (!root || !panel) {
    throw new Error('applyLostConnectionSize requires valid root and panel elements.');
  }

  const effFormat = resolveEffectiveLostConnectionFormat(options.format || 'auto', hostParent);
  const scale = clampScale(options.scale !== undefined ? options.scale : 1.0);

  // Zero transitions for instant Lost Connection rendering
  root.style.transition = 'none';
  if (backdrop) backdrop.style.transition = 'none';
  panel.style.transition = 'none';
  panel.style.transform = 'none';

  // Root is always a fullscreen overlay covering the viewport or host section
  root.style.inset = '0';
  root.style.width = '100%';
  root.style.height = '100%';
  root.style.display = 'flex';
  root.style.alignItems = 'center';
  root.style.justifyContent = 'center';
  root.style.padding = '0px';

  let widthCss = '100%';
  let heightCss = '100%';

  if (options.width !== undefined || options.height !== undefined) {
    widthCss = formatCssLength(options.width) || '100%';
    heightCss = formatCssLength(options.height) || '100%';
  } else if (Math.abs(scale - 1) > 0.01) {
    const pct = Math.round(Math.min(100, scale * 100));
    widthCss = `${pct}%`;
    heightCss = `${pct}%`;
  }

  panel.style.width = widthCss;
  panel.style.height = heightCss;
  panel.style.maxWidth = '100%';
  panel.style.maxHeight = '100%';
  panel.style.borderRadius = '0px';
  panel.style.border = 'none';

  if (videoWrap) {
    videoWrap.style.aspectRatio = 'auto';
  }

  if (videoEl) {
    videoEl.style.objectFit = effFormat === 'phone-portrait-fill' ? 'cover' : 'contain';
    if (scale > 1.01 && options.width === undefined && options.height === undefined) {
      videoEl.style.transform = `scale(${scale.toFixed(2)})`;
      videoEl.style.transformOrigin = 'center center';
    } else {
      videoEl.style.transform = 'none';
    }
  }

  if (statusScrim) {
    const padY = Math.max(10, Math.round(16 * Math.min(1.25, Math.max(0.8, scale))));
    const padX = Math.max(12, Math.round(20 * Math.min(1.25, Math.max(0.8, scale))));
    statusScrim.style.padding = `${padY}px ${padX}px`;
    statusScrim.style.fontSize = `${Math.round(13 * Math.min(1.25, Math.max(0.8, scale)))}px`;
  }

  return {
    mode: 'fullscreen',
    format: effFormat,
    scale,
    widthCss,
    heightCss,
  };
}

/**
 * Stateful sizer controller for making the Fullscreen Lost Connection overlay
 * smaller or bigger or setting exact custom dimensions.
 */
export function createLostConnectionSizer(elements, initialConfig = {}) {
  let currentConfig =
    typeof initialConfig === 'number'
      ? { scale: initialConfig, format: 'auto' }
      : { scale: 1.0, format: 'auto', ...initialConfig };

  let state = applyLostConnectionSize(elements, currentConfig);

  const onResize = () => {
    if (currentConfig.format === 'auto') {
      state = applyLostConnectionSize(elements, currentConfig);
    }
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('resize', onResize);
  }

  return {
    setFormat: (format) => {
      currentConfig = { ...currentConfig, format: format || 'auto' };
      state = applyLostConnectionSize(elements, currentConfig);
      return state;
    },
    setScale: (multiplier) => {
      currentConfig = {
        ...currentConfig,
        scale: clampScale(multiplier),
        width: undefined,
        height: undefined,
      };
      state = applyLostConnectionSize(elements, currentConfig);
      return state;
    },
    makeSmaller: (step = 0.15) => {
      const next = clampScale((currentConfig.scale || state.scale || 1) - Math.abs(step));
      currentConfig = { ...currentConfig, scale: next, width: undefined, height: undefined };
      state = applyLostConnectionSize(elements, currentConfig);
      return state;
    },
    makeBigger: (step = 0.15) => {
      const next = clampScale((currentConfig.scale || state.scale || 1) + Math.abs(step));
      currentConfig = { ...currentConfig, scale: next, width: undefined, height: undefined };
      state = applyLostConnectionSize(elements, currentConfig);
      return state;
    },
    setDimensions: (width, height) => {
      currentConfig = { ...currentConfig, width, height, scale: 1.0 };
      state = applyLostConnectionSize(elements, currentConfig);
      return state;
    },
    refresh: () => {
      state = applyLostConnectionSize(elements, currentConfig);
      return state;
    },
    getState: () => ({ ...state }),
    destroy: () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('resize', onResize);
      }
    },
  };
}
