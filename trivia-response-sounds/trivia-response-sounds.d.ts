import type {
  CorrectResponseSoundController,
  CorrectResponseSoundOptions,
  CorrectResponseSoundPlayOptions,
  SoundPlaybackMode,
} from './correct-response/correct-response-sound.js';
import type {
  WrongResponseSoundController,
  WrongResponseSoundOptions,
  WrongResponseSoundPlayOptions,
} from './wrong-response/wrong-response-sound.js';

export {
  CORRECT_SOUND_DURATION_SEC,
  createCorrectResponseSound,
  playCorrectResponseSound,
} from './correct-response/correct-response-sound.js';

export {
  WRONG_SOUND_DURATION_SEC,
  createWrongResponseSound,
  playWrongResponseSound,
} from './wrong-response/wrong-response-sound.js';

export type {
  SoundPlaybackMode,
  CorrectResponseSoundController,
  CorrectResponseSoundOptions,
  CorrectResponseSoundPlayOptions,
  WrongResponseSoundController,
  WrongResponseSoundOptions,
  WrongResponseSoundPlayOptions,
};

export interface TriviaResponseSoundsOptions {
  volume?: number;
  masterVolume?: number;
  mode?: SoundPlaybackMode;
  muted?: boolean;
  stopPreviousOnPlay?: boolean;
  correctWavUrl?: string;
  wrongWavUrl?: string;
  onPlay?: (info: { kind: 'correct' | 'wrong'; mode: 'synth' | 'wav'; duration: number }) => void;
  onEnd?: (info: { kind: 'correct' | 'wrong' }) => void;
}

export interface TriviaResponseSoundsController {
  playCorrect: (options?: CorrectResponseSoundPlayOptions) => Promise<boolean>;
  playWrong: (options?: WrongResponseSoundPlayOptions) => Promise<boolean>;
  playForAnswer: (
    isCorrect: boolean,
    options?: CorrectResponseSoundPlayOptions,
  ) => Promise<boolean>;
  stopAll: () => void;
  preloadAll: () => Promise<void>;
  setVolume: (volume: number) => void;
  setMasterVolume: (percent: number) => void;
  setMuted: (muted: boolean) => void;
  setMode: (mode: SoundPlaybackMode) => void;
  correct: CorrectResponseSoundController;
  wrong: WrongResponseSoundController;
  destroy: () => void;
}

export function createTriviaResponseSounds(
  options?: TriviaResponseSoundsOptions,
): TriviaResponseSoundsController;

export function playTriviaResponseSound(
  isCorrect: boolean,
  options?: CorrectResponseSoundPlayOptions & { volume?: number; masterVolume?: number },
): Promise<boolean>;
