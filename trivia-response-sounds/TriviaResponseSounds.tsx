import { useCallback, useEffect, useRef } from 'react';
import {
  createTriviaResponseSounds,
  type CorrectResponseSoundPlayOptions,
  type TriviaResponseSoundsController,
  type TriviaResponseSoundsOptions,
} from './trivia-response-sounds.js';

export function useTriviaResponseSounds(options: TriviaResponseSoundsOptions = {}) {
  const managerRef = useRef<TriviaResponseSoundsController | null>(null);

  useEffect(() => {
    const manager = createTriviaResponseSounds(options);
    managerRef.current = manager;
    return () => {
      manager.destroy();
      managerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (options.masterVolume !== undefined) {
      managerRef.current?.setMasterVolume(options.masterVolume);
    } else if (options.volume !== undefined) {
      managerRef.current?.setVolume(options.volume);
    }
  }, [options.volume, options.masterVolume]);

  useEffect(() => {
    if (options.muted !== undefined) {
      managerRef.current?.setMuted(options.muted);
    }
  }, [options.muted]);

  useEffect(() => {
    if (options.mode !== undefined) {
      managerRef.current?.setMode(options.mode);
    }
  }, [options.mode]);

  const playCorrect = useCallback(
    (playOpts?: CorrectResponseSoundPlayOptions) =>
      managerRef.current ? managerRef.current.playCorrect(playOpts) : Promise.resolve(false),
    [],
  );

  const playWrong = useCallback(
    (playOpts?: CorrectResponseSoundPlayOptions) =>
      managerRef.current ? managerRef.current.playWrong(playOpts) : Promise.resolve(false),
    [],
  );

  const playForAnswer = useCallback(
    (isCorrect: boolean, playOpts?: CorrectResponseSoundPlayOptions) =>
      managerRef.current
        ? managerRef.current.playForAnswer(isCorrect, playOpts)
        : Promise.resolve(false),
    [],
  );

  const stopAll = useCallback(() => {
    managerRef.current?.stopAll();
  }, []);

  return { playCorrect, playWrong, playForAnswer, stopAll, managerRef };
}

export interface TriviaResponseSoundsProps extends TriviaResponseSoundsOptions {
  /** Current result state to play when triggerKey changes */
  isCorrect?: boolean;
  /** Increment or change this value after a user answers to trigger sound */
  triggerKey?: number | string;
}

export function TriviaResponseSounds({
  isCorrect = true,
  triggerKey,
  ...options
}: TriviaResponseSoundsProps) {
  const { playForAnswer } = useTriviaResponseSounds(options);
  const firstMountRef = useRef(true);

  useEffect(() => {
    if (firstMountRef.current) {
      firstMountRef.current = false;
      return;
    }
    if (triggerKey !== undefined && triggerKey !== 0 && triggerKey !== '') {
      playForAnswer(isCorrect);
    }
  }, [triggerKey, isCorrect, playForAnswer]);

  return null;
}
