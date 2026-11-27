import { useEffect, useRef } from 'react';
import {
  createSgssSongs3DWidget,
  type SgssClickEvent,
  type SgssMotionMode,
  type SgssSongs3DController,
} from './sgss-songs-3d.js';

export interface SgssSongs3DWidgetProps {
  motionMode?: SgssMotionMode;
  speed?: number;
  background?: string | 'transparent';
  showStudioFloor?: boolean;
  enableOrbit?: boolean;
  enableSoundFeedback?: boolean;
  masterVolume?: number;
  groovePlaying?: boolean;
  className?: string;
  onClick?: (event: SgssClickEvent) => void;
  onLetterClick?: (char: string, index: number) => void;
}

/**
 * Drop-in React wrapper for the living 3D SGSS SONGS badge.
 */
export function SgssSongs3DWidget({
  motionMode = 'wave',
  speed = 1.0,
  background = 'transparent',
  showStudioFloor = false,
  enableOrbit = true,
  enableSoundFeedback = true,
  masterVolume = 70,
  groovePlaying = false,
  className = '',
  onClick,
  onLetterClick,
}: SgssSongs3DWidgetProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<SgssSongs3DController | null>(null);
  const onClickRef = useRef(onClick);
  const onLetterClickRef = useRef(onLetterClick);

  onClickRef.current = onClick;
  onLetterClickRef.current = onLetterClick;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const controller = createSgssSongs3DWidget(el, {
      motionMode,
      speed,
      background,
      showStudioFloor,
      enableOrbit,
      enableSoundFeedback,
      masterVolume,
      onClick: (ev) => onClickRef.current?.(ev),
      onLetterClick: (ch, idx) => onLetterClickRef.current?.(ch, idx),
    });
    controllerRef.current = controller;

    return () => {
      controller.destroy();
      controllerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [background, showStudioFloor, enableOrbit]);

  useEffect(() => {
    controllerRef.current?.setMotionMode(motionMode);
  }, [motionMode]);

  useEffect(() => {
    controllerRef.current?.setSpeed(speed);
  }, [speed]);

  useEffect(() => {
    controllerRef.current?.setAudioEnabled(enableSoundFeedback);
  }, [enableSoundFeedback]);

  useEffect(() => {
    controllerRef.current?.setMasterVolume(masterVolume);
  }, [masterVolume]);

  useEffect(() => {
    controllerRef.current?.setGroovePlaying(groovePlaying);
  }, [groovePlaying]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: '100%', height: '100%', position: 'relative' }}
      aria-label="Interactive animated 3D SGSS SONGS emblem"
    />
  );
}

export default SgssSongs3DWidget;
