import type { QuestionNumberMotionMode } from './question-number-3d.js';

export interface QuestionNumberImageOptions {
  imageSrc?: string;
  motionMode?: QuestionNumberMotionMode;
  speed?: number;
  intensity?: number;
  enableSoundFeedback?: boolean;
  masterVolume?: number;
  onClick?: () => void;
}

export interface QuestionNumberImageController {
  pulse(): void;
  setMotionMode(mode: QuestionNumberMotionMode): void;
  setSpeed(speed: number): void;
  setIntensity(intensity: number): void;
  setAudioEnabled(enabled: boolean): void;
  setMasterVolume(percent: number): void;
  destroy(): void;
}

export function createQuestionNumberImageWidget(
  container: HTMLElement,
  options?: QuestionNumberImageOptions,
): QuestionNumberImageController;
