import { useEffect, useRef } from 'react';
import {
  createLostConnectionOverlay,
  type LostConnectionOverlayController,
  type LostConnectionOverlayState,
  type LostConnectionReason,
} from './lost-connection-overlay.js';
import type { LostConnectionVideoFormat } from './lost-connection-sizing.js';

export interface LostConnectionOverlayProps {
  /** Mount inside a custom container instead of fixed fullscreen viewport */
  contained?: boolean;
  /** Video asset overrides (useful in Vite/Next.js bundlers) */
  mp4Src?: string;
  webmSrc?: string;
  posterSrc?: string;
  /** Responsive format: 'auto' | 'desktop-landscape' | 'phone-portrait' | 'fullscreen' */
  format?: LostConnectionVideoFormat;
  /** Scale multiplier from 0.45 to 1.80 inside the fullscreen overlay */
  scale?: number;
  width?: number | string;
  height?: number | string;
  /** Makes the fullscreen overlay transparent so the app/game background stays visible */
  transparent?: boolean;
  /** Background opacity (0.0 to 1.0) when not fully transparent */
  backgroundOpacity?: number;
  /** Automatically monitor navigator.onLine, Network Information, and heartbeat probes */
  autoDetectNetwork?: boolean;
  pingUrl?: string;
  pingIntervalMs?: number;
  allowDismiss?: boolean;
  /** Optional simulated state ('offline' | 'poor-connection' | 'online' | null) */
  simulatedState?: LostConnectionReason | 'online' | null;
  className?: string;
  onStateChange?: (state: LostConnectionOverlayState) => void;
  onReconnect?: (info: { latencyMs: number | null }) => void;
  onConnectionLost?: (info: { reason: LostConnectionReason; latencyMs: number | null }) => void;
  onControllerReady?: (controller: LostConnectionOverlayController | null) => void;
}

/**
 * Drop-in React Fullscreen Lost Connection Overlay.
 * Silent, zero CSS transitions, words pre-mounted in DOM, and supports
 * transparent rendering so the background remains visible underneath.
 */
export function LostConnectionOverlay({
  contained = false,
  mp4Src,
  webmSrc,
  posterSrc,
  format = 'auto',
  scale = 1.0,
  width,
  height,
  transparent = false,
  backgroundOpacity = 0.94,
  autoDetectNetwork = true,
  pingUrl,
  pingIntervalMs = 10000,
  allowDismiss = false,
  simulatedState = null,
  className,
  onStateChange,
  onReconnect,
  onConnectionLost,
  onControllerReady,
}: LostConnectionOverlayProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const ctrlRef = useRef<LostConnectionOverlayController | null>(null);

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

    const controller = createLostConnectionOverlay({
      container: contained ? containerRef.current : null,
      mp4Src,
      webmSrc,
      posterSrc,
      format,
      scale,
      width,
      height,
      transparent,
      backgroundOpacity,
      autoDetectNetwork,
      pingUrl,
      pingIntervalMs,
      allowDismiss,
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
  }, [contained, mp4Src, webmSrc, posterSrc, autoDetectNetwork, allowDismiss, pingUrl]);

  useEffect(() => {
    ctrlRef.current?.setFormat(format);
  }, [format]);

  useEffect(() => {
    ctrlRef.current?.setScale(scale);
  }, [scale]);

  useEffect(() => {
    if (width !== undefined || height !== undefined) {
      ctrlRef.current?.setDimensions(width ?? 'auto', height);
    }
  }, [width, height]);

  useEffect(() => {
    ctrlRef.current?.setTransparent(transparent);
  }, [transparent]);

  useEffect(() => {
    ctrlRef.current?.setBackgroundOpacity(backgroundOpacity);
  }, [backgroundOpacity]);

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

export default LostConnectionOverlay;
