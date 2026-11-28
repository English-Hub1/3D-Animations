import type { ArenaLoadingMotionMode } from './arena-loading-3d.js';

export interface ArenaLoadingImageOptions {
  imageSrc?: string;
  text?: string;
  progress?: number | null;
  motionMode?: ArenaLoadingMotionMode;
  speed?: number;
  intensity?: number;
  enableSoundFeedback?: boolean;
  masterVolume?: number;
  onPulse?: () => void;
}

export interface ArenaLoadingImageController {
  setMotionMode(mode: ArenaLoadingMotionMode): void;
  setSpeed(speed: number): void;
  setIntensity(intensity: number): void;
  setText(text: string): void;
  setProgress(progress: number | null): void;
  pulse(): void;
  setAudioEnabled(enabled: boolean): void;
  setMasterVolume(percent: number): void;
  destroy(): void;
}

export function createArenaLoadingImageWidget(
  container: HTMLElement,
  options?: ArenaLoadingImageOptions,
): ArenaLoadingImageController;
