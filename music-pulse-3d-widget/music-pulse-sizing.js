/**
 * Dedicated Sizing & Button-Fit Helper for Music Pulse 3D Widget.
 * Makes it easy to place the audio-reactive 3D tile inside a mini player bar,
 * album card, or full-screen visualizer and resize it smaller or bigger.
 */

export const MUSIC_SIZE_PRESETS = {
  xs: { width: 76, height: 76 },
  sm: { width: 150, height: 150 },
  md: { width: 280, height: 280 },
  lg: { width: 420, height: 420 },
  xl: { width: 560, height: 560 },
  full: { width: '100%', height: '100%' },
};

function toCssUnit(value) {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return `${Math.max(36, Math.round(value))}px`;
  }
  return String(value);
}

export function applyMusicPulse3DSize(container, size = 'md') {
  if (!container) {
    throw new Error('applyMusicPulse3DSize requires a valid DOM container element.');
  }

  let width = MUSIC_SIZE_PRESETS.md.width;
  let height = MUSIC_SIZE_PRESETS.md.height;
  let scale = 1;
  let preset = 'md';

  if (typeof size === 'string' && MUSIC_SIZE_PRESETS[size]) {
    preset = size;
    width = MUSIC_SIZE_PRESETS[size].width;
    height = MUSIC_SIZE_PRESETS[size].height;
  } else if (typeof size === 'number' && Number.isFinite(size)) {
    preset = 'custom';
    scale = Math.max(0.25, Math.min(3.0, size));
    width = Math.round(MUSIC_SIZE_PRESETS.md.width * scale);
    height = Math.round(MUSIC_SIZE_PRESETS.md.height * scale);
  } else if (size && typeof size === 'object') {
    preset = size.preset && MUSIC_SIZE_PRESETS[size.preset] ? size.preset : 'custom';
    const base = MUSIC_SIZE_PRESETS[preset] || MUSIC_SIZE_PRESETS.md;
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

export function createMusicPulse3DSizer(container, initialSize = 'md') {
  let state = applyMusicPulse3DSize(container, initialSize);
  const baseWidth = typeof state.width === 'number' ? state.width : MUSIC_SIZE_PRESETS.md.width;
  const baseHeight = typeof state.height === 'number' ? state.height : MUSIC_SIZE_PRESETS.md.height;
  let currentScale = state.scale || 1;

  return {
    setPreset: (presetName) => {
      state = applyMusicPulse3DSize(container, presetName);
      currentScale = 1;
      return state;
    },
    setDimensions: (width, height = width) => {
      state = applyMusicPulse3DSize(container, { width, height, scale: 1 });
      currentScale = 1;
      return state;
    },
    setScale: (multiplier) => {
      currentScale = Math.max(0.25, Math.min(3.0, Number(multiplier) || 1));
      state = applyMusicPulse3DSize(container, {
        width: baseWidth,
        height: baseHeight,
        scale: currentScale,
      });
      return state;
    },
    makeSmaller: (step = 0.2) => {
      currentScale = Math.max(0.25, currentScale - Math.abs(step));
      state = applyMusicPulse3DSize(container, {
        width: baseWidth,
        height: baseHeight,
        scale: currentScale,
      });
      return state;
    },
    makeBigger: (step = 0.2) => {
      currentScale = Math.min(3.0, currentScale + Math.abs(step));
      state = applyMusicPulse3DSize(container, {
        width: baseWidth,
        height: baseHeight,
        scale: currentScale,
      });
      return state;
    },
    getSize: () => ({ ...state, scale: currentScale }),
  };
}
