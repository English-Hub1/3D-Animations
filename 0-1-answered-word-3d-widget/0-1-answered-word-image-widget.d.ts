import type { AnsweredWordMotionMode } from './0-1-answered-word-3d.js';

export interface AnsweredWordImageOptions {
  imageSrc?: string;
  motionMode?: AnsweredWordMotionMode;
  speed?: number;
  intensity?: number;
  enableSoundFeedback?: boolean;
  masterVolume?: number;
  onClick?: () => void;
}

export interface AnsweredWordImageController {
  pulse(): void;
  setMotionMode(mode: AnsweredWordMotionMode): void;
  setSpeed(speed: number): void;
  setIntensity(intensity: number): void;
  setAudioEnabled(enabled: boolean): void;
  setMasterVolume(percent: number): void;
  destroy(): void;
}

export function createAnsweredWordImageWidget(
  container: HTMLElement,
  options?: AnsweredWordImageOptions,
): AnsweredWordImageController;
