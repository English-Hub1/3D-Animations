import { useEffect, useRef } from 'react';
import {
  createMusicPulse3DWidget,
  type MusicPulse3DController,
} from './music-pulse-3d.js';

export interface MusicPulse3DWidgetProps {
  audioElement?: HTMLMediaElement | null;
  manualLoudness?: number | null;
  demoSongPlaying?: boolean;
  baseSpeed?: number;
  loudnessSensitivity?: number;
  masterVolume?: number;
  background?: string | 'transparent';
  showStudioFloor?: boolean;
  enableOrbit?: boolean;
  className?: string;
  onLoudness?: (loudness: number, speedMultiplier: number) => void;
  onClick?: (meta: { loudness: number }) => void;
}

/**
 * Drop-in React component for the loudness-reactive 3D Music Pulse tile.
 */
export function MusicPulse3DWidget({
  audioElement = null,
  manualLoudness = null,
  demoSongPlaying = false,
  baseSpeed = 1.0,
  loudnessSensitivity = 1.0,
  masterVolume = 75,
  background = 'transparent',
  showStudioFloor = false,
  enableOrbit = true,
  className = '',
  onLoudness,
  onClick,
}: MusicPulse3DWidgetProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<MusicPulse3DController | null>(null);
  const onLoudnessRef = useRef(onLoudness);
  const onClickRef = useRef(onClick);

  onLoudnessRef.current = onLoudness;
  onClickRef.current = onClick;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const controller = createMusicPulse3DWidget(el, {
      baseSpeed,
      loudnessSensitivity,
      masterVolume,
      background,
      showStudioFloor,
      enableOrbit,
      onLoudness: (l, s) => onLoudnessRef.current?.(l, s),
      onClick: (meta) => onClickRef.current?.(meta),
    });
    controllerRef.current = controller;

    return () => {
      controller.destroy();
      controllerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [background, showStudioFloor, enableOrbit]);

  useEffect(() => {
    if (audioElement) {
      controllerRef.current?.connectAudioElement(audioElement);
    }
  }, [audioElement]);

  useEffect(() => {
    controllerRef.current?.setLoudness(manualLoudness);
  }, [manualLoudness]);

  useEffect(() => {
    controllerRef.current?.setDemoSongPlaying(demoSongPlaying);
  }, [demoSongPlaying]);

  useEffect(() => {
    controllerRef.current?.setBaseSpeed(baseSpeed);
  }, [baseSpeed]);

  useEffect(() => {
    controllerRef.current?.setSensitivity(loudnessSensitivity);
  }, [loudnessSensitivity]);

  useEffect(() => {
    controllerRef.current?.setMasterVolume(masterVolume);
  }, [masterVolume]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: '100%', height: '100%', position: 'relative' }}
      aria-label="Audio-reactive 3D music visualizer badge"
    />
  );
}

export default MusicPulse3DWidget;
