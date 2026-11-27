/**
 * Dedicated Sizing & Button-Fit Helper for Volume 3D Widget.
 * Makes it easy to embed Volume 3D as a small toolbar button, HUD corner widget,
 * or full-size panel and dynamically make it smaller or bigger.
 */

export const VOLUME_SIZE_PRESETS = {
  xs: { width: 84, height: 84 },
  sm: { width: 140, height: 140 },
  md: { width: 240, height: 240 },
  lg: { width: 360, height: 360 },
  xl: { width: 500, height: 500 },
  full: { width: '100%', height: '100%' },
};

function toCssUnit(value) {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return `${Math.max(32, Math.round(value))}px`;
  }
  return String(value);
}

/**
 * Apply a preset ('xs'|'sm'|'md'|'lg'|'xl'|'full'), scale number (e.g. 0.5 or 1.5),
 * or custom { width, height, scale } directly to the widget container element.
 */
export function applyVolume3DSize(container, size = 'md') {
  if (!container) {
    throw new Error('applyVolume3DSize requires a valid DOM container element.');
  }

  let width = VOLUME_SIZE_PRESETS.md.width;
  let height = VOLUME_SIZE_PRESETS.md.height;
  let scale = 1;
  let preset = 'md';

  if (typeof size === 'string' && VOLUME_SIZE_PRESETS[size]) {
    preset = size;
    width = VOLUME_SIZE_PRESETS[size].width;
    height = VOLUME_SIZE_PRESETS[size].height;
  } else if (typeof size === 'number' && Number.isFinite(size)) {
    preset = 'custom';
    scale = Math.max(0.25, Math.min(3.0, size));
    width = Math.round(VOLUME_SIZE_PRESETS.md.width * scale);
    height = Math.round(VOLUME_SIZE_PRESETS.md.height * scale);
  } else if (size && typeof size === 'object') {
    preset = size.preset && VOLUME_SIZE_PRESETS[size.preset] ? size.preset : 'custom';
    const base = VOLUME_SIZE_PRESETS[preset] || VOLUME_SIZE_PRESETS.md;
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

/**
 * Create a sizing controller to make the 3D volume button smaller or bigger at runtime.
 */
export function createVolume3DSizer(container, initialSize = 'md') {
  let state = applyVolume3DSize(container, initialSize);
  const baseWidth = typeof state.width === 'number' ? state.width : VOLUME_SIZE_PRESETS.md.width;
  const baseHeight = typeof state.height === 'number' ? state.height : VOLUME_SIZE_PRESETS.md.height;
  let currentScale = state.scale || 1;

  return {
    setPreset: (presetName) => {
      state = applyVolume3DSize(container, presetName);
      currentScale = 1;
      return state;
    },
    setDimensions: (width, height = width) => {
      state = applyVolume3DSize(container, { width, height, scale: 1 });
      currentScale = 1;
      return state;
    },
    setScale: (multiplier) => {
      currentScale = Math.max(0.25, Math.min(3.0, Number(multiplier) || 1));
      state = applyVolume3DSize(container, {
        width: baseWidth,
        height: baseHeight,
        scale: currentScale,
      });
      return state;
    },
    makeSmaller: (step = 0.2) => {
      currentScale = Math.max(0.25, currentScale - Math.abs(step));
      state = applyVolume3DSize(container, {
        width: baseWidth,
        height: baseHeight,
        scale: currentScale,
      });
      return state;
    },
    makeBigger: (step = 0.2) => {
      currentScale = Math.min(3.0, currentScale + Math.abs(step));
      state = applyVolume3DSize(container, {
        width: baseWidth,
        height: baseHeight,
        scale: currentScale,
      });
      return state;
    },
    getSize: () => ({ ...state, scale: currentScale }),
  };
}
