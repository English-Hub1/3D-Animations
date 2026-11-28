import {
  CORRECT_SOUND_DURATION_SEC,
  createCorrectResponseSound,
  playCorrectResponseSound,
} from './correct-response/correct-response-sound.js';
import {
  WRONG_SOUND_DURATION_SEC,
  createWrongResponseSound,
  playWrongResponseSound,
} from './wrong-response/wrong-response-sound.js';

export {
  CORRECT_SOUND_DURATION_SEC,
  WRONG_SOUND_DURATION_SEC,
  createCorrectResponseSound,
  createWrongResponseSound,
  playCorrectResponseSound,
  playWrongResponseSound,
};

/**
 * Create a unified sound manager controlling both the 3s Correct Response
 * and 3s Wrong Response sounds with shared volume, mute, and overlap prevention.
 */
export function createTriviaResponseSounds(userOptions = {}) {
  const options = {
    volume: 0.85,
    masterVolume: undefined,
    mode: 'auto', // 'auto' | 'synth' | 'wav'
    muted: false,
    stopPreviousOnPlay: true,
    onPlay: null,
    onEnd: null,
    ...userOptions,
  };

  const correct = createCorrectResponseSound({
    volume: options.volume,
    masterVolume: options.masterVolume,
    mode: options.mode,
    wavUrl: options.correctWavUrl,
    muted: options.muted,
    onPlay: (info) => options.onPlay?.({ kind: 'correct', ...info }),
    onEnd: () => options.onEnd?.({ kind: 'correct' }),
  });

  const wrong = createWrongResponseSound({
    volume: options.volume,
    masterVolume: options.masterVolume,
    mode: options.mode,
    wavUrl: options.wrongWavUrl,
    muted: options.muted,
    onPlay: (info) => options.onPlay?.({ kind: 'wrong', ...info }),
    onEnd: () => options.onEnd?.({ kind: 'wrong' }),
  });

  function playCorrect(playOpts = {}) {
    if (options.stopPreviousOnPlay) wrong.stop();
    return correct.play(playOpts);
  }

  function playWrong(playOpts = {}) {
    if (options.stopPreviousOnPlay) correct.stop();
    return wrong.play(playOpts);
  }

  function playForAnswer(isCorrect, playOpts = {}) {
    return isCorrect ? playCorrect(playOpts) : playWrong(playOpts);
  }

  return {
    playCorrect,
    playWrong,
    playForAnswer,
    stopAll: () => {
      correct.stop();
      wrong.stop();
    },
    preloadAll: async () => {
      await Promise.all([correct.preload(), wrong.preload()]);
    },
    setVolume: (vol) => {
      correct.setVolume(vol);
      wrong.setVolume(vol);
    },
    setMasterVolume: (percent) => {
      correct.setMasterVolume(percent);
      wrong.setMasterVolume(percent);
    },
    setMuted: (muted) => {
      correct.setMuted(muted);
      wrong.setMuted(muted);
    },
    setMode: (mode) => {
      correct.setMode(mode);
      wrong.setMode(mode);
    },
    correct,
    wrong,
    destroy: () => {
      correct.destroy();
      wrong.destroy();
    },
  };
}

let sharedManager = null;

/**
 * One-liner helper to play either sound based on boolean isCorrect.
 */
export function playTriviaResponseSound(isCorrect, options = {}) {
  if (!sharedManager) {
    sharedManager = createTriviaResponseSounds();
  }
  if (options.volume !== undefined) sharedManager.setVolume(options.volume);
  if (options.masterVolume !== undefined) sharedManager.setMasterVolume(options.masterVolume);
  return sharedManager.playForAnswer(Boolean(isCorrect), options);
}
