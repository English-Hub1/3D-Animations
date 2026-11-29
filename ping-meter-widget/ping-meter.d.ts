import type {
  PingMeterPlacement,
  PingMeterPositionMode,
  PingMeterSizer,
  PingMeterSizingState,
} from './ping-meter-sizing';

export type PingQuality = 'excellent' | 'good' | 'fair' | 'poor' | 'offline';
export type PingMeterTheme = 'dark' | 'light' | 'transparent';

export interface PingMeterState {
  pingMs: number | null;
  quality: PingQuality;
  online: boolean;
  transparent: boolean;
  backgroundOpacity: number;
  sizing: PingMeterSizingState;
}

export interface PingMeterOptions {
  pingUrl?: string;
  method?: 'HEAD' | 'GET';
  intervalMs?: number;
  timeoutMs?: number;
  scale?: number;
  width?: number | string;
  height?: number | string;
  placement?: PingMeterPlacement;
  positionMode?: PingMeterPositionMode;
  offsetX?: number;
  offsetY?: number;
  zIndex?: number;
  theme?: PingMeterTheme;
  transparent?: boolean;
  backgroundOpacity?: number;
  label?: string;
  autoStart?: boolean;
  simulatedPingMs?: number | 'offline' | null;
  onPing?: (state: PingMeterState) => void;
  onStatusChange?: (state: PingMeterState) => void;
}

export interface PingMeterController {
  readonly sizer: PingMeterSizer;
  pushSample(ms: number | null, ok?: boolean): void;
  setPingUrl(url: string): void;
  setIntervalMs(ms: number): void;
  setSimulatedPing(val: number | 'offline' | null): void;
  setTheme(theme: PingMeterTheme): void;
  setTransparent(transparent: boolean): void;
  setBackgroundOpacity(opacity: number): void;
  setLabel(label: string): void;
  setScale(multiplier: number): PingMeterSizingState;
  makeSmaller(step?: number): PingMeterSizingState;
  makeBigger(step?: number): PingMeterSizingState;
  setDimensions(width: number | string, height?: number | string): PingMeterSizingState;
  setPlacement(
    placement: PingMeterPlacement,
    positionMode?: PingMeterPositionMode,
    offsetX?: number,
    offsetY?: number,
  ): PingMeterSizingState;
  getState(): PingMeterState;
  destroy(): void;
}

export function classifyPingQuality(
  latencyMs: number | null,
  online?: boolean,
): PingQuality;

export function createPingMeter(
  container: HTMLElement,
  options?: PingMeterOptions,
): PingMeterController;
