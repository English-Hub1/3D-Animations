import { useEffect, useRef } from 'react';
import {
  createVolume3DWidget,
  type Volume3DController,
  type Volume3DOptions,
  type VolumeClickMode,
} from './volume-3d-control.js';

export interface Volume3DWidgetProps {
  value?: number;
  step?: number;
  clickMode?: VolumeClickMode;
  background?: string | 'transparent';
  showStudioFloor?: boolean;
  enableOrbit?: boolean;
  enableSoundFeedback?: boolean;
  className?: string;
  onChange?: Volume3DOptions['onChange'];
  onHoverZone?: Volume3DOptions['onHoverZone'];
}

/**
 * Drop-in React wrapper for the interactive 3D Volume Control widget.
 * Ideal for React web apps, audio mixers, and web game pause/settings menus.
 */
export function Volume3DWidget({
  value = 70,
  step = 10,
  clickMode = 'smart',
  background = 'transparent',
  showStudioFloor = false,
  enableOrbit = true,
  enableSoundFeedback = true,
  className = '',
  onChange,
  onHoverZone,
}: Volume3DWidgetProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<Volume3DController | null>(null);
  const onChangeRef = useRef(onChange);
  const onHoverRef = useRef(onHoverZone);

  onChangeRef.current = onChange;
  onHoverRef.current = onHoverZone;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const controller = createVolume3DWidget(el, {
      initialVolume: value,
      step,
      clickMode,
      background,
      showStudioFloor,
      enableOrbit,
      enableSoundFeedback,
      onChange: (pct, meta) => onChangeRef.current?.(pct, meta),
      onHoverZone: (zone) => onHoverRef.current?.(zone),
    });
    controllerRef.current = controller;

    return () => {
      controller.destroy();
      controllerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [background, showStudioFloor, enableOrbit, step]);

  useEffect(() => {
    const ctrl = controllerRef.current;
    if (ctrl && ctrl.getVolume() !== value) {
      ctrl.setVolume(value, false);
    }
  }, [value]);

  useEffect(() => {
    controllerRef.current?.setClickMode(clickMode);
  }, [clickMode]);

  useEffect(() => {
    controllerRef.current?.setAudioEnabled(enableSoundFeedback);
  }, [enableSoundFeedback]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: '100%', height: '100%', position: 'relative' }}
      aria-label={`3D Volume Control at ${value}%`}
      role="slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    />
  );
}

export default Volume3DWidget;
