import { useCallback, useEffect, useRef } from 'react';
import {
  createCorrectResponseSound,
  type CorrectResponseSoundController,
  type CorrectResponseSoundOptions,
  type CorrectResponseSoundPlayOptions,
} from './correct-response-sound.js';

export function useCorrectResponseSound(options: CorrectResponseSoundOptions = {}) {
  const controllerRef = useRef<CorrectResponseSoundController | null>(null);

  useEffect(() => {
    const ctrl = createCorrectResponseSound(options);
    controllerRef.current = ctrl;
    return () => {
      ctrl.destroy();
      controllerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (options.masterVolume !== undefined) {
      controllerRef.current?.setMasterVolume(options.masterVolume);
    } else if (options.volume !== undefined) {
      controllerRef.current?.setVolume(options.volume);
    }
  }, [options.volume, options.masterVolume]);

  useEffect(() => {
    if (options.muted !== undefined) {
      controllerRef.current?.setMuted(options.muted);
    }
  }, [options.muted]);

  useEffect(() => {
    if (options.mode !== undefined) {
      controllerRef.current?.setMode(options.mode);
    }
  }, [options.mode]);

  const play = useCallback(
    (playOpts?: CorrectResponseSoundPlayOptions) =>
      controllerRef.current ? controllerRef.current.play(playOpts) : Promise.resolve(false),
    [],
  );

  const stop = useCallback(() => {
    controllerRef.current?.stop();
  }, []);

  return { play, stop, controllerRef };
}

export interface CorrectResponseSoundProps extends CorrectResponseSoundOptions {
  /** Increment or change this value to trigger playback automatically */
  triggerKey?: number | string | boolean;
  /** Optional custom button label when rendered as a standalone button */
  label?: string;
  className?: string;
}

export function CorrectResponseSound({
  triggerKey,
  label,
  className,
  ...options
}: CorrectResponseSoundProps) {
  const { play } = useCorrectResponseSound(options);
  const firstMountRef = useRef(true);

  useEffect(() => {
    if (firstMountRef.current) {
      firstMountRef.current = false;
      return;
    }
    if (triggerKey !== undefined && triggerKey !== false && triggerKey !== 0) {
      play();
    }
  }, [triggerKey, play]);

  if (!label) return null;

  return (
    <button type="button" onClick={() => play()} className={className}>
      {label}
    </button>
  );
}
