import { useEffect, useRef } from 'react';
import {
  createArenaSyncOverlay,
  type ArenaSyncOverlayController,
  type ArenaSyncOverlayMode,
  type ArenaSyncOverlayState,
  type ArenaSyncReason,
  type ArenaSyncVideoFormat,
} from './arena-sync-overlay.js';

export interface ArenaSyncOverlayProps {
  /** Mount inside a custom container instead of fixed full viewport */
  contained?: boolean;
  /** Video asset overrides (useful in Vite/Next.js bundlers) */
  mp4Src?: string;
  webmSrc?: string;
  posterSrc?: string;
  /** 'overlay' = full-screen backdrop; 'widget' = floating corner widget */
  mode?: ArenaSyncOverlayMode;
  /** Responsive format: 'auto' | 'desktop-landscape' | 'phone-portrait' | 'fullscreen' */
  format?: ArenaSyncVideoFormat;
  /** Show on initial mount while app is booting */
  showOnBoot?: boolean;
  /** Set true once your initial app load/sync completes */
  appReady?: boolean;
  /** Minimum display duration for initial boot video in ms */
  minBootDurationMs?: number;
  /** True when your app is syncing data in the background */
  syncing?: boolean;
  /** Custom title/subtitle shown during background sync */
  syncTitle?: string;
  syncMessage?: string;
  /** Delay before popping up on fast background syncs (default 180ms) */
  syncPopupDelayMs?: number;
  /** Automatically monitor navigator.onLine, Network Information, and ping probes */
  autoDetectNetwork?: boolean;
  pingUrl?: string;
  pingIntervalMs?: number;
  allowDismiss?: boolean;
  showModeSwitch?: boolean;
  muted?: boolean;
  /** Optional simulated state for testing ('loading' | 'syncing' | 'offline' | 'poor-connection' | 'online' | null) */
  simulatedState?: ArenaSyncReason | 'online' | null;
  className?: string;
  onStateChange?: (state: ArenaSyncOverlayState) => void;
  onReconnect?: (info: { latencyMs: number | null }) => void;
  onConnectionLost?: (info: { reason: ArenaSyncReason; latencyMs: number | null }) => void;
  onControllerReady?: (controller: ArenaSyncOverlayController | null) => void;
}

/**
 * Drop-in React overlay/widget powered by `arena-intro-video`.
 * Automatically pops up when:
 * - App is initially loading (`showOnBoot` / `!appReady`)
 * - App is syncing in the background (`syncing`)
 * - User loses internet connection (`offline`)
 * - Connection is slow or unstable (`poor-connection`)
 */
export function ArenaSyncOverlay({
  contained = false,
  mp4Src,
  webmSrc,
  posterSrc,
  mode = 'overlay',
  format = 'auto',
  showOnBoot = true,
  appReady = false,
  minBootDurationMs = 1600,
  syncing = false,
  syncTitle,
  syncMessage,
  syncPopupDelayMs = 180,
  autoDetectNetwork = true,
  pingUrl,
  pingIntervalMs = 12000,
  allowDismiss = false,
  showModeSwitch = false,
  muted = true,
  simulatedState = null,
  className,
  onStateChange,
  onReconnect,
  onConnectionLost,
  onControllerReady,
}: ArenaSyncOverlayProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const ctrlRef = useRef<ArenaSyncOverlayController | null>(null);

  const onStateChangeRef = useRef(onStateChange);
  onStateChangeRef.current = onStateChange;
  const onReconnectRef = useRef(onReconnect);
  onReconnectRef.current = onReconnect;
  const onConnectionLostRef = useRef(onConnectionLost);
  onConnectionLostRef.current = onConnectionLost;
  const onControllerReadyRef = useRef(onControllerReady);
  onControllerReadyRef.current = onControllerReady;

  useEffect(() => {
    if (contained && !containerRef.current) return;

    const controller = createArenaSyncOverlay({
      container: contained ? containerRef.current : null,
      mp4Src,
      webmSrc,
      posterSrc,
      mode,
      format,
      muted,
      showOnBoot,
      minBootDurationMs,
      syncPopupDelayMs,
      autoDetectNetwork,
      pingUrl,
      pingIntervalMs,
      allowDismiss,
      showModeSwitch,
      onStateChange: (st) => onStateChangeRef.current?.(st),
      onReconnect: (info) => onReconnectRef.current?.(info),
      onConnectionLost: (info) => onConnectionLostRef.current?.(info),
    });

    ctrlRef.current = controller;
    onControllerReadyRef.current?.(controller);

    return () => {
      onControllerReadyRef.current?.(null);
      controller.destroy();
      ctrlRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contained, mp4Src, webmSrc, posterSrc, autoDetectNetwork, allowDismiss, showModeSwitch, pingUrl]);

  useEffect(() => {
    ctrlRef.current?.setMode(mode);
  }, [mode]);

  useEffect(() => {
    ctrlRef.current?.setFormat(format);
  }, [format]);

  useEffect(() => {
    ctrlRef.current?.setMuted(muted);
  }, [muted]);

  useEffect(() => {
    if (appReady) {
      ctrlRef.current?.markAppReady();
    }
  }, [appReady]);

  useEffect(() => {
    ctrlRef.current?.setSyncing(syncing, syncTitle, syncMessage);
  }, [syncing, syncTitle, syncMessage]);

  useEffect(() => {
    ctrlRef.current?.setSimulatedState(simulatedState);
  }, [simulatedState]);

  if (contained) {
    return (
      <div
        ref={containerRef}
        className={className}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      />
    );
  }

  return null;
}

export default ArenaSyncOverlay;
