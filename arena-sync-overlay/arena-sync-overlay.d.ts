export type ArenaSyncReason =
  | 'loading'
  | 'syncing'
  | 'offline'
  | 'poor-connection';

export type ArenaSyncOverlayMode = 'overlay' | 'widget';

export type ArenaSyncVideoFormat =
  | 'auto'
  | 'desktop-landscape'
  | 'phone-portrait'
  | 'phone-portrait-fill'
  | 'fullscreen';

export interface ArenaSyncOverlayState {
  visible: boolean;
  reason: ArenaSyncReason | null;
  mode: ArenaSyncOverlayMode;
  format: ArenaSyncVideoFormat;
  muted: boolean;
  online: boolean;
  networkQuality: 'good' | 'poor' | 'offline';
  latencyMs: number | null;
  reconnectAttempts: number;
  activeSyncCount: number;
  bootDone: boolean;
  simulatedState: ArenaSyncReason | 'online' | null;
}

export interface ArenaSyncOverlayOptions {
  container?: HTMLElement | null;
  mp4Src?: string;
  webmSrc?: string;
  posterSrc?: string;
  mode?: ArenaSyncOverlayMode;
  format?: ArenaSyncVideoFormat;
  muted?: boolean;
  volume?: number;
  playbackRate?: number;
  showOnBoot?: boolean;
  autoReadyOnWindowLoad?: boolean;
  minBootDurationMs?: number;
  syncPopupDelayMs?: number;
  autoDetectNetwork?: boolean;
  pingUrl?: string;
  pingIntervalMs?: number;
  retryIntervalMs?: number;
  pingTimeoutMs?: number;
  slowPingThresholdMs?: number;
  slowRttMs?: number;
  minDownlinkMbps?: number;
  allowDismiss?: boolean;
  showModeSwitch?: boolean;
  zIndex?: number;
  onStateChange?: (state: ArenaSyncOverlayState) => void;
  onReconnect?: (info: { latencyMs: number | null }) => void;
  onConnectionLost?: (info: { reason: ArenaSyncReason; latencyMs: number | null }) => void;
}

export interface ArenaSyncOverlayController {
  readonly element: HTMLDivElement;
  readonly videoElement: HTMLVideoElement;
  show(reason?: ArenaSyncReason, message?: string): void;
  hide(): void;
  markAppReady(): void;
  restartBoot(): void;
  setSyncing(active: boolean, titleOrMessage?: string, subtitle?: string): void;
  trackSync<T>(promise: Promise<T>, title?: string, subtitle?: string): Promise<T>;
  checkConnectionNow(): Promise<void>;
  setSimulatedState(state: ArenaSyncReason | 'online' | null): void;
  setMode(mode: ArenaSyncOverlayMode): void;
  setFormat(format: ArenaSyncVideoFormat): void;
  setMuted(muted: boolean): void;
  getState(): ArenaSyncOverlayState;
  subscribe(listener: (state: ArenaSyncOverlayState) => void): () => void;
  destroy(): void;
}

export function createArenaSyncOverlay(
  options?: ArenaSyncOverlayOptions,
): ArenaSyncOverlayController;
