export type LostConnectionVideoFormat =
  | 'auto'
  | 'desktop-landscape'
  | 'phone-portrait'
  | 'phone-portrait-fill'
  | 'fullscreen';

export interface LostConnectionSizingElements {
  root: HTMLElement;
  backdrop?: HTMLElement | null;
  panel: HTMLElement;
  videoWrap?: HTMLElement | null;
  videoEl?: HTMLVideoElement | null;
  statusScrim?: HTMLElement | null;
  hostParent?: HTMLElement | null;
}

export interface LostConnectionSizingOptions {
  format?: LostConnectionVideoFormat;
  scale?: number;
  width?: number | string;
  height?: number | string;
}

export interface LostConnectionSizingState {
  mode: 'fullscreen';
  format: string;
  scale: number;
  widthCss: string;
  heightCss: string;
}

export interface LostConnectionSizer {
  setFormat(format: LostConnectionVideoFormat): LostConnectionSizingState;
  setScale(multiplier: number): LostConnectionSizingState;
  makeSmaller(step?: number): LostConnectionSizingState;
  makeBigger(step?: number): LostConnectionSizingState;
  setDimensions(width: number | string, height?: number | string): LostConnectionSizingState;
  refresh(): LostConnectionSizingState;
  getState(): LostConnectionSizingState;
  destroy(): void;
}

export const LOST_CONNECTION_FULLSCREEN: {
  label: string;
  width: string;
  height: string;
  aspectRatio: string;
  scale: number;
};

export function resolveEffectiveLostConnectionFormat(
  format?: LostConnectionVideoFormat,
  hostParent?: HTMLElement | null,
): string;

export function applyLostConnectionSize(
  elements: LostConnectionSizingElements,
  options?: LostConnectionSizingOptions,
): LostConnectionSizingState;

export function createLostConnectionSizer(
  elements: LostConnectionSizingElements,
  initialConfig?: number | LostConnectionSizingOptions,
): LostConnectionSizer;
