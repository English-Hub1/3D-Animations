/**
 * Dedicated Sizing & Button-Fit Helper for SGSS SONGS 3D Emblem Widget.
 * Makes it easy to drop SGSS SONGS into a navbar button, banner slot, or hero stage
 * and dynamically make it smaller or bigger.
 */

export const SGSS_SIZE_PRESETS = {
  xs: { width: 120, height: 78 },
  sm: { width: 200, height: 130 },
  md: { width: 320, height: 210 },
  lg: { width: 460, height: 300 },
  xl: { width: 640, height: 420 },
  full: { width: '100%', height: '100%' },
};

function toCssUnit(value) {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return `${Math.max(40, Math.round(value))}px`;
  }
  return String(value);
}

export function applySgssSongs3DSize(container, size = 'md') {
  if (!container) {
    throw new Error('applySgssSongs3DSize requires a valid DOM container element.');
  }

  let width = SGSS_SIZE_PRESETS.md.width;
  let height = SGSS_SIZE_PRESETS.md.height;
  let scale = 1;
  let preset = 'md';

  if (typeof size === 'string' && SGSS_SIZE_PRESETS[size]) {
    preset = size;
    width = SGSS_SIZE_PRESETS[size].width;
    height = SGSS_SIZE_PRESETS[size].height;
  } else if (typeof size === 'number' && Number.isFinite(size)) {
    preset = 'custom';
    scale = Math.max(0.25, Math.min(3.0, size));
    width = Math.round(SGSS_SIZE_PRESETS.md.width * scale);
    height = Math.round(SGSS_SIZE_PRESETS.md.height * scale);
  } else if (size && typeof size === 'object') {
    preset = size.preset && SGSS_SIZE_PRESETS[size.preset] ? size.preset : 'custom';
    const base = SGSS_SIZE_PRESETS[preset] || SGSS_SIZE_PRESETS.md;
    scale = typeof size.scale === 'number' ? Math.max(0.25, Math.min(3.0, size.scale)) : 1;
    const rawW = size.width !== undefined ? size.width : base.width;
    const rawH = size.height !== undefined ? size.height : base.height;
    width = typeof rawW === 'number' ? Math.round(rawW * scale) : rawW;
    height = typeof rawH === 'number' ? Math.round(rawH * scale) : rawH;
  }

  container.style.width = toCssUnit(width);
  container.style.height = toCssUnit(height);
  container.style.flexShrink = '0';
  container.style.position = container.style.position || 'relative';
  container.style.transition = 'width 220ms ease, height 220ms ease';

  return { width, height, scale, preset };
}

export function createSgssSongs3DSizer(container, initialSize = 'md') {
  let state = applySgssSongs3DSize(container, initialSize);
  const baseWidth = typeof state.width === 'number' ? state.width : SGSS_SIZE_PRESETS.md.width;
  const baseHeight = typeof state.height === 'number' ? state.height : SGSS_SIZE_PRESETS.md.height;
  let currentScale = state.scale || 1;

  return {
    setPreset: (presetName) => {
      state = applySgssSongs3DSize(container, presetName);
      currentScale = 1;
      return state;
    },
    setDimensions: (width, height = Math.round(Number(width) * 0.65)) => {
      state = applySgssSongs3DSize(container, { width, height, scale: 1 });
      currentScale = 1;
      return state;
    },
    setScale: (multiplier) => {
      currentScale = Math.max(0.25, Math.min(3.0, Number(multiplier) || 1));
      state = applySgssSongs3DSize(container, {
        width: baseWidth,
        height: baseHeight,
        scale: currentScale,
      });
      return state;
    },
    makeSmaller: (step = 0.2) => {
      currentScale = Math.max(0.25, currentScale - Math.abs(step));
      state = applySgssSongs3DSize(container, {
        width: baseWidth,
        height: baseHeight,
        scale: currentScale,
      });
      return state;
    },
    makeBigger: (step = 0.2) => {
      currentScale = Math.min(3.0, currentScale + Math.abs(step));
      state = applySgssSongs3DSize(container, {
        width: baseWidth,
        height: baseHeight,
        scale: currentScale,
      });
      return state;
    },
    getSize: () => ({ ...state, scale: currentScale }),
  };
}
