export const CORRECT_SOUND_DURATION_SEC: number;

export type SoundPlaybackMode = 'auto' | 'synth' | 'wav';

export interface CorrectResponseSoundOptions {
  /** Gain volume from 0.0 to 1.0 (default: 0.85) */
  volume?: number;
  /** Alternative volume from 0 to 100 */
  masterVolume?: number;
  /** Playback mode: 'auto' (WAV + synth fallback), 'synth', or 'wav' */
  mode?: SoundPlaybackMode;
  /** Custom URL/path to correct-response.wav */
  wavUrl?: string;
  /** Start muted */
  muted?: boolean;
  /** Callback invoked when playback starts */
  onPlay?: (info: { mode: 'synth' | 'wav'; duration: number }) => void;
  /** Callback invoked when the 3-second sound finishes */
  onEnd?: () => void;
}

export interface CorrectResponseSoundPlayOptions {
  mode?: SoundPlaybackMode;
  volume?: number;
}

export interface CorrectResponseSoundController {
  play: (options?: CorrectResponseSoundPlayOptions) => Promise<boolean>;
  stop: () => void;
  preload: () => Promise<AudioBuffer | null>;
  setVolume: (volume: number) => void;
  setMasterVolume: (percent: number) => void;
  setMuted: (muted: boolean) => void;
  setMode: (mode: SoundPlaybackMode) => void;
  setWavUrl: (url: string) => void;
  getState: () => {
    volume: number;
    muted: boolean;
    mode: SoundPlaybackMode;
    wavUrl: string;
    duration: number;
    wavLoaded: boolean;
  };
  destroy: () => void;
}

export function createCorrectResponseSound(
  options?: CorrectResponseSoundOptions,
): CorrectResponseSoundController;

export function playCorrectResponseSound(
  options?: CorrectResponseSoundPlayOptions & { volume?: number; masterVolume?: number },
): Promise<boolean>;
