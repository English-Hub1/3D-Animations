import type { HistoryWordMotionMode } from './history-word-3d.js';

export interface HistoryWordImageOptions {
  imageSrc?: string;
  motionMode?: HistoryWordMotionMode;
  speed?: number;
  intensity?: number;
  enableSoundFeedback?: boolean;
  masterVolume?: number;
  onClick?: () => void;
}

export interface HistoryWordImageController {
  pulse(): void;
  setMotionMode(mode: HistoryWordMotionMode): void;
  setSpeed(speed: number): void;
  setIntensity(intensity: number): void;
  setAudioEnabled(enabled: boolean): void;
  setMasterVolume(percent: number): void;
  destroy(): void;
}

export function createHistoryWordImageWidget(
  container: HTMLElement,
  options?: HistoryWordImageOptions,
): HistoryWordImageController;
