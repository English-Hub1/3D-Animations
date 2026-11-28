import { useEffect, useRef } from 'react';
import {
  createArenaLoading3DWidget,
  type ArenaLoading3DController,
  type ArenaLoadingMotionMode,
} from './arena-loading-3d.js';

export interface ArenaLoading3DWidgetProps {
  text?: string;
  progress?: number | null;
  motionMode?: ArenaLoadingMotionMode;
  speed?: number;
  intensity?: number;
  background?: string | 'transparent';
  showStudioFloor?: boolean;
  showText?: boolean;
  enableOrbit?: boolean;
  enableSoundFeedback?: boolean;
  masterVolume?: number;
  className?: string;
  onPulse?: () => void;
}

/**
 * Drop-in React wrapper for the living 3D "Connecting to the Arena" Loading Widget.
 */
export function ArenaLoading3DWidget({
  text = 'Connecting to the Arena',
  progress = null,
  motionMode = 'gyro',
  speed = 1.0,
  intensity = 1.0,
  background = '#060911',
  showStudioFloor = true,
  showText = true,
  enableOrbit = true,
  enableSoundFeedback = true,
  masterVolume = 75,
  className = '',
  onPulse,
}: ArenaLoading3DWidgetProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<ArenaLoading3DController | null>(null);
  const onPulseRef = useRef(onPulse);

  onPulseRef.current = onPulse;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const controller = createArenaLoading3DWidget(el, {
      text,
      progress,
      motionMode,
      speed,
      intensity,
      background,
      showStudioFloor,
      showText,
      enableOrbit,
      enableSoundFeedback,
      masterVolume,
      onPulse: () => onPulseRef.current?.(),
    });
    controllerRef.current = controller;

    return () => {
      controller.destroy();
      controllerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [background, showStudioFloor, showText, enableOrbit]);

  useEffect(() => {
    controllerRef.current?.setText(text);
  }, [text]);

  useEffect(() => {
    controllerRef.current?.setProgress(progress);
  }, [progress]);

  useEffect(() => {
    controllerRef.current?.setMotionMode(motionMode);
  }, [motionMode]);

  useEffect(() => {
    controllerRef.current?.setSpeed(speed);
  }, [speed]);

  useEffect(() => {
    controllerRef.current?.setIntensity(intensity);
  }, [intensity]);

  useEffect(() => {
    controllerRef.current?.setAudioEnabled(enableSoundFeedback);
  }, [enableSoundFeedback]);

  useEffect(() => {
    controllerRef.current?.setMasterVolume(masterVolume);
  }, [masterVolume]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: '100%', height: '100%', position: 'relative' }}
      aria-label="Animated 3D Arena Loading Emblem"
    />
  );
}

export default ArenaLoading3DWidget;
