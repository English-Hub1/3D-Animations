import { useEffect, useRef } from 'react';
import {
  createPingMeter,
  type PingMeterController,
  type PingMeterState,
  type PingMeterTheme,
} from './ping-meter.js';
import type {
  PingMeterPlacement,
  PingMeterPositionMode,
} from './ping-meter-sizing.js';

export interface PingMeterWidgetProps {
  pingUrl?: string;
  intervalMs?: number;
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
  simulatedPingMs?: number | 'offline' | null;
  className?: string;
  onPing?: (state: PingMeterState) => void;
  onStatusChange?: (state: PingMeterState) => void;
  onControllerReady?: (controller: PingMeterController | null) => void;
}

/**
 * Drop-in React wrapper for the real-time Ping HUD Badge widget.
 * Supports transparent rendering, arbitrary sizing, and placement in any section.
 */
export function PingMeterWidget({
  pingUrl = '',
  intervalMs = 1000,
  scale = 1.0,
  width,
  height,
  placement = 'inline',
  positionMode,
  offsetX = 16,
  offsetY = 16,
  zIndex = 50,
  theme = 'dark',
  transparent = false,
  backgroundOpacity = 0.94,
  label = 'Network Ping',
  simulatedPingMs = null,
  className = '',
  onPing,
  onStatusChange,
  onControllerReady,
}: PingMeterWidgetProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const ctrlRef = useRef<PingMeterController | null>(null);

  const onPingRef = useRef(onPing);
  onPingRef.current = onPing;
  const onStatusChangeRef = useRef(onStatusChange);
  onStatusChangeRef.current = onStatusChange;
  const onReadyRef = useRef(onControllerReady);
  onReadyRef.current = onControllerReady;

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const controller = createPingMeter(el, {
      pingUrl,
      intervalMs,
      scale,
      width,
      height,
      placement,
      positionMode,
      offsetX,
      offsetY,
      zIndex,
      theme,
      transparent,
      backgroundOpacity,
      label,
      simulatedPingMs,
      onPing: (st) => onPingRef.current?.(st),
      onStatusChange: (st) => onStatusChangeRef.current?.(st),
    });

    ctrlRef.current = controller;
    onReadyRef.current?.(controller);

    return () => {
      onReadyRef.current?.(null);
      controller.destroy();
      ctrlRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    ctrlRef.current?.setPingUrl(pingUrl);
  }, [pingUrl]);

  useEffect(() => {
    ctrlRef.current?.setIntervalMs(intervalMs);
  }, [intervalMs]);

  useEffect(() => {
    ctrlRef.current?.setScale(scale);
  }, [scale]);

  useEffect(() => {
    if (width !== undefined || height !== undefined) {
      ctrlRef.current?.setDimensions(width ?? 'auto', height);
    }
  }, [width, height]);

  useEffect(() => {
    ctrlRef.current?.setPlacement(placement, positionMode, offsetX, offsetY);
  }, [placement, positionMode, offsetX, offsetY]);

  useEffect(() => {
    ctrlRef.current?.setTheme(theme);
  }, [theme]);

  useEffect(() => {
    ctrlRef.current?.setTransparent(transparent);
  }, [transparent]);

  useEffect(() => {
    ctrlRef.current?.setBackgroundOpacity(backgroundOpacity);
  }, [backgroundOpacity]);

  useEffect(() => {
    ctrlRef.current?.setLabel(label);
  }, [label]);

  useEffect(() => {
    ctrlRef.current?.setSimulatedPing(simulatedPingMs);
  }, [simulatedPingMs]);

  return <div ref={mountRef} className={className} />;
}

export default PingMeterWidget;
