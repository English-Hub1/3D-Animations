import type { LeaderboardLoadingMotionMode } from './leaderboard-loading-3d.js';

export interface LeaderboardLoadingImageOptions {
  imageSrc?: string;
  loadingText?: string;
  progress?: number | null;
  motionMode?: LeaderboardLoadingMotionMode;
  speed?: number;
  intensity?: number;
  enableSoundFeedback?: boolean;
  masterVolume?: number;
  onClick?: () => void;
}

export interface LeaderboardLoadingImageController {
  pulse(): void;
  setLoadingText(text: string): void;
  setProgress(pct: number | null): void;
  setMotionMode(mode: LeaderboardLoadingMotionMode): void;
  setSpeed(speed: number): void;
  setIntensity(intensity: number): void;
  setAudioEnabled(enabled: boolean): void;
  setMasterVolume(percent: number): void;
  destroy(): void;
}

export function createLeaderboardLoadingImageWidget(
  container: HTMLElement,
  options?: LeaderboardLoadingImageOptions,
): LeaderboardLoadingImageController;
