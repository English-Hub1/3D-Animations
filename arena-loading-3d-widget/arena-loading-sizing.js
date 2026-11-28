/**
 * Dedicated Sizing & Layout Helper for Arena Loading 3D Widget.
 * Makes it easy to resize the "Connecting to the Arena" loading 3D smaller
 * or bigger, or fit it cleanly inside any splash screen, modal, HUD, or stage.
 */

export const ARENA_LOADING_SIZE_PRESETS = {
  xs: { width: 180, height: 112 },
  sm: { width: 320, height: 192 },
  md: { width: 480, height: 288 },
  lg: { width: 680, height: 408 },
  xl: { width: 920, height: 552 },
  full: { width: '100%', height: '100%' },
};

function toCssUnit(value) {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return `${Math.max(80, Math.round(value))}px`;
  }
  return String(value);
}

export function applyArenaLoading3DSize(container, size = 'md') {
  if (!container) {
    throw new Error('applyArenaLoading3DSize requires a valid DOM container element.');
  }

  let width = ARENA_LOADING_SIZE_PRESETS.md.width;
  let height = ARENA_LOADING_SIZE_PRESETS.md.height;
  let scale = 1;
  let preset = 'md';

  if (typeof size === 'string' && ARENA_LOADING_SIZE_PRESETS[size]) {
    preset = size;
    width = ARENA_LOADING_SIZE_PRESETS[size].width;
    height = ARENA_LOADING_SIZE_PRESETS[size].height;
  } else if (typeof size === 'number' && Number.isFinite(size)) {
    preset = 'custom';
    scale = Math.max(0.25, Math.min(3.0, size));
    width = Math.round(ARENA_LOADING_SIZE_PRESETS.md.width * scale);
    height = Math.round(ARENA_LOADING_SIZE_PRESETS.md.height * scale);
  } else if (size && typeof size === 'object') {
    preset = size.preset && ARENA_LOADING_SIZE_PRESETS[size.preset] ? size.preset : 'custom';
    const base = ARENA_LOADING_SIZE_PRESETS[preset] || ARENA_LOADING_SIZE_PRESETS.md;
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

export function createArenaLoading3DSizer(container, initialSize = 'md') {
  let state = applyArenaLoading3DSize(container, initialSize);
  const baseWidth =
    typeof state.width === 'number' ? state.width : ARENA_LOADING_SIZE_PRESETS.md.width;
  const baseHeight =
    typeof state.height === 'number' ? state.height : ARENA_LOADING_SIZE_PRESETS.md.height;
  let currentScale = state.scale || 1;

  return {
    setPreset: (presetName) => {
      state = applyArenaLoading3DSize(container, presetName);
      currentScale = 1;
      return state;
    },
    setDimensions: (width, height = Math.round(Number(width) * 0.6)) => {
      state = applyArenaLoading3DSize(container, { width, height, scale: 1 });
      currentScale = 1;
      return state;
    },
    setScale: (multiplier) => {
      currentScale = Math.max(0.25, Math.min(3.0, Number(multiplier) || 1));
      state = applyArenaLoading3DSize(container, {
        width: baseWidth,
        height: baseHeight,
        scale: currentScale,
      });
      return state;
    },
    makeSmaller: (step = 0.2) => {
      currentScale = Math.max(0.25, currentScale - Math.abs(step));
      state = applyArenaLoading3DSize(container, {
        width: baseWidth,
        height: baseHeight,
        scale: currentScale,
      });
      return state;
    },
    makeBigger: (step = 0.2) => {
      currentScale = Math.min(3.0, currentScale + Math.abs(step));
      state = applyArenaLoading3DSize(container, {
        width: baseWidth,
        height: baseHeight,
        scale: currentScale,
      });
      return state;
    },
    getSize: () => ({ ...state, scale: currentScale }),
  };
}
