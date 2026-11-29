import type {
  LostConnectionSizer,
  LostConnectionSizingState,
  LostConnectionVideoFormat,
} from './lost-connection-sizing';

export type LostConnectionReason = 'offline' | 'poor-connection';
export type LostConnectionNetworkQuality = 'good' | 'poor' | 'offline';

export interface LostConnectionOverlayState {
  visible: boolean;
  reason: LostConnectionReason | null;
  mode: 'fullscreen';
  transparent: boolean;
  backgroundOpacity: number;
  online: boolean;
  networkQuality: LostConnectionNetworkQuality;
  latencyMs: number | null;
  reconnectAttempts: number;
  simulatedState: LostConnectionReason | 'online' | null;
  sizing: LostConnectionSizingState;
}

export interface LostConnectionOverlayOptions {
  container?: HTMLElement | null;
  mp4Src?: string;
  webmSrc?: string;
  posterSrc?: string;
  format?: LostConnectionVideoFormat;
  scale?: number;
  width?: number | string;
  height?: number | string;
  transparent?: boolean;
  backgroundOpacity?: number;
  playbackRate?: number;
  autoDetectNetwork?: boolean;
  pingUrl?: string;
  pingIntervalMs?: number;
  retryIntervalMs?: number;
  pingTimeoutMs?: number;
  slowPingThresholdMs?: number;
  slowRttMs?: number;
  minDownlinkMbps?: number;
  allowDismiss?: boolean;
  zIndex?: number;
  onStateChange?: (state: LostConnectionOverlayState) => void;
  onReconnect?: (info: { latencyMs: number | null }) => void;
  onConnectionLost?: (info: { reason: LostConnectionReason; latencyMs: number | null }) => void;
}

export interface LostConnectionOverlayController {
  readonly element: HTMLDivElement;
  readonly videoElement: HTMLVideoElement;
  readonly sizer: LostConnectionSizer;
  show(reason?: LostConnectionReason): void;
  hide(): void;
  reportOffline(): void;
  reportPoorConnection(): void;
  reportOnline(): void;
  checkConnectionNow(): Promise<void>;
  setSimulatedState(state: LostConnectionReason | 'online' | null): void;
  setTransparent(transparent: boolean): void;
  setBackgroundOpacity(opacity: number): void;
  setFormat(format: LostConnectionVideoFormat): void;
  setScale(multiplier: number): LostConnectionSizingState;
  makeSmaller(step?: number): LostConnectionSizingState;
  makeBigger(step?: number): LostConnectionSizingState;
  setDimensions(width: number | string, height?: number | string): LostConnectionSizingState;
  getState(): LostConnectionOverlayState;
  subscribe(listener: (state: LostConnectionOverlayState) => void): () => void;
  destroy(): void;
}

export function createLostConnectionOverlay(
  options?: LostConnectionOverlayOptions,
): LostConnectionOverlayController;
