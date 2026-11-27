import type { TriviaRumbleMotionMode } from './trivia-rumble-elite-3d.js';

export interface TriviaRumbleEliteImageOptions {
  imageSrc?: string;
  motionMode?: TriviaRumbleMotionMode;
  speed?: number;
  intensity?: number;
  enableSoundFeedback?: boolean;
  masterVolume?: number;
  onClick?: () => void;
}

export interface TriviaRumbleEliteImageController {
  pulse(): void;
  setMotionMode(mode: TriviaRumbleMotionMode): void;
  setSpeed(speed: number): void;
  setIntensity(intensity: number): void;
  setAudioEnabled(enabled: boolean): void;
  setMasterVolume(percent: number): void;
  destroy(): void;
}

export function createTriviaRumbleEliteImageWidget(
  container: HTMLElement,
  options?: TriviaRumbleEliteImageOptions,
): TriviaRumbleEliteImageController;
