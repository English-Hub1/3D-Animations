/**
 * Dedicated Sizing & Placement Code File for the Ping HUD Badge Widget.
 * Allows resizing the HUD Badge to any scale or custom dimensions and placing it
 * anywhere (inline, top-left, top-right, bottom-left, bottom-right, center, or
 * custom coordinates) inside any section of an app or game.
 */

export const PING_METER_HUD_BASE = {
  label: 'HUD Badge',
  width: 220,
  minHeight: 54,
  paddingX: 12,
  paddingY: 9,
  scale: 1.0,
  borderRadius: 12,
};

export const PING_METER_PLACEMENTS = [
  'inline',
  'top-left',
  'top-right',
  'bottom-left',
  'bottom-right',
  'top-center',
  'bottom-center',
  'center',
];

function clampScale(val) {
  const num = Number(val);
  if (!Number.isFinite(num)) return 1;
  return Math.max(0.4, Math.min(3.0, num));
}

function formatCssSize(val) {
  if (typeof val === 'number' && Number.isFinite(val)) {
    return `${Math.max(24, Math.round(val))}px`;
  }
  if (typeof val === 'string' && val.trim().length > 0) {
    return val.trim();
  }
  return null;
}

function applyPlacementStyles(container, options) {
  const placement = options.placement || 'inline';
  const offsetX = Number.isFinite(Number(options.offsetX)) ? Number(options.offsetX) : 16;
  const offsetY = Number.isFinite(Number(options.offsetY)) ? Number(options.offsetY) : 16;
  const zIndex = Number.isFinite(Number(options.zIndex)) ? Number(options.zIndex) : 50;

  // Reset positional styles before applying
  container.style.top = '';
  container.style.right = '';
  container.style.bottom = '';
  container.style.left = '';
  container.style.transform = '';

  if (placement === 'inline' && (!options.positionMode || options.positionMode === 'relative')) {
    container.style.position = 'relative';
    container.style.zIndex = options.zIndex !== undefined ? String(zIndex) : '';
    return 'relative';
  }

  const positionMode =
    options.positionMode === 'fixed' || options.positionMode === 'absolute' || options.positionMode === 'relative'
      ? options.positionMode
      : 'absolute';

  container.style.position = positionMode;
  container.style.zIndex = String(zIndex);

  if (placement && typeof placement === 'object') {
    if (placement.top !== undefined) container.style.top = formatCssSize(placement.top) || `${offsetY}px`;
    if (placement.right !== undefined) container.style.right = formatCssSize(placement.right) || `${offsetX}px`;
    if (placement.bottom !== undefined) container.style.bottom = formatCssSize(placement.bottom) || `${offsetY}px`;
    if (placement.left !== undefined) container.style.left = formatCssSize(placement.left) || `${offsetX}px`;
    return positionMode;
  }

  switch (placement) {
    case 'top-left':
      container.style.top = `${offsetY}px`;
      container.style.left = `${offsetX}px`;
      break;
    case 'top-right':
      container.style.top = `${offsetY}px`;
      container.style.right = `${offsetX}px`;
      break;
    case 'bottom-left':
      container.style.bottom = `${offsetY}px`;
      container.style.left = `${offsetX}px`;
      break;
    case 'bottom-right':
      container.style.bottom = `${offsetY}px`;
      container.style.right = `${offsetX}px`;
      break;
    case 'top-center':
      container.style.top = `${offsetY}px`;
      container.style.left = '50%';
      container.style.transform = 'translateX(-50%)';
      break;
    case 'bottom-center':
      container.style.bottom = `${offsetY}px`;
      container.style.left = '50%';
      container.style.transform = 'translateX(-50%)';
      break;
    case 'center':
      container.style.top = '50%';
      container.style.left = '50%';
      container.style.transform = 'translate(-50%, -50%)';
      break;
    default:
      container.style.position = 'relative';
      return 'relative';
  }

  return positionMode;
}

/**
 * Applies scale, custom dimensions, and placement directly to the Ping HUD Badge
 * container and inner badge element.
 */
export function applyPingMeterSize(
  container,
  widgetRoot = null,
  sizeOrOptions = {},
) {
  if (!container) {
    throw new Error('applyPingMeterSize requires a valid DOM container element.');
  }

  let opts = {};
  if (typeof sizeOrOptions === 'number' && Number.isFinite(sizeOrOptions)) {
    opts = { scale: sizeOrOptions };
  } else if (sizeOrOptions && typeof sizeOrOptions === 'object') {
    opts = sizeOrOptions;
  }

  const scale = clampScale(opts.scale !== undefined ? opts.scale : PING_METER_HUD_BASE.scale);
  const customWidthCss = formatCssSize(opts.width);
  const customHeightCss = formatCssSize(opts.height);

  const numericWidth =
    typeof opts.width === 'number' && Number.isFinite(opts.width)
      ? Math.max(96, Math.round(opts.width))
      : Math.round(PING_METER_HUD_BASE.width * scale);

  const numericHeight =
    typeof opts.height === 'number' && Number.isFinite(opts.height)
      ? Math.max(28, Math.round(opts.height))
      : Math.round(PING_METER_HUD_BASE.minHeight * scale);

  const widthCss = opts.width === 'auto' ? 'auto' : customWidthCss || `${numericWidth}px`;
  const minHeightCss = opts.height === 'auto' ? 'auto' : customHeightCss || `${numericHeight}px`;

  const paddingX = Math.max(6, Math.round(PING_METER_HUD_BASE.paddingX * Math.min(1.6, Math.max(0.6, scale))));
  const paddingY = Math.max(4, Math.round(PING_METER_HUD_BASE.paddingY * Math.min(1.6, Math.max(0.6, scale))));

  container.style.width = widthCss;
  container.style.maxWidth = '100%';
  container.style.minHeight = minHeightCss;
  container.style.display = 'inline-block';
  container.style.boxSizing = 'border-box';
  container.style.transition = 'width 160ms ease, min-height 160ms ease';

  const resolvedPositionMode = applyPlacementStyles(container, opts);

  const target = widgetRoot || container.firstElementChild;
  if (target) {
    target.style.width = widthCss === 'auto' ? 'auto' : '100%';
    target.style.minHeight = minHeightCss;
    target.style.padding = `${paddingY}px ${paddingX}px`;
    target.style.borderRadius = `${Math.round(PING_METER_HUD_BASE.borderRadius * Math.min(1.4, Math.max(0.65, scale)))}px`;
    target.style.boxSizing = 'border-box';
    target.style.fontSize = `${Math.round(13 * Math.min(2.0, Math.max(0.65, scale)))}px`;
  }

  return {
    preset: 'hud-badge',
    scale,
    width: numericWidth,
    minHeight: numericHeight,
    placement: opts.placement || 'inline',
    positionMode: resolvedPositionMode,
  };
}

/**
 * Stateful sizer & placement controller so apps or games can resize and position
 * the Ping HUD Badge dynamically at any size and in any section.
 */
export function createPingMeterSizer(
  container,
  widgetRoot = null,
  initialConfig = {},
) {
  let currentConfig =
    typeof initialConfig === 'number'
      ? { scale: initialConfig }
      : { scale: 1.0, placement: 'inline', ...initialConfig };

  let state = applyPingMeterSize(container, widgetRoot, currentConfig);

  return {
    setScale: (multiplier) => {
      currentConfig = { ...currentConfig, scale: clampScale(multiplier) };
      state = applyPingMeterSize(container, widgetRoot, currentConfig);
      return state;
    },
    makeSmaller: (step = 0.15) => {
      const next = clampScale((currentConfig.scale || state.scale || 1) - Math.abs(step));
      currentConfig = { ...currentConfig, scale: next };
      state = applyPingMeterSize(container, widgetRoot, currentConfig);
      return state;
    },
    makeBigger: (step = 0.15) => {
      const next = clampScale((currentConfig.scale || state.scale || 1) + Math.abs(step));
      currentConfig = { ...currentConfig, scale: next };
      state = applyPingMeterSize(container, widgetRoot, currentConfig);
      return state;
    },
    setDimensions: (width, height) => {
      currentConfig = { ...currentConfig, width, height };
      state = applyPingMeterSize(container, widgetRoot, currentConfig);
      return state;
    },
    setPlacement: (placement, positionMode, offsetX, offsetY) => {
      currentConfig = {
        ...currentConfig,
        placement: placement || 'inline',
        ...(positionMode !== undefined ? { positionMode } : {}),
        ...(offsetX !== undefined ? { offsetX } : {}),
        ...(offsetY !== undefined ? { offsetY } : {}),
      };
      state = applyPingMeterSize(container, widgetRoot, currentConfig);
      return state;
    },
    getState: () => ({ ...state }),
    destroy: () => {},
  };
}
