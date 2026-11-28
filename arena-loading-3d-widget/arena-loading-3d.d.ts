export type ArenaLoadingMotionMode = 'gyro' | 'pulse' | 'warp' | 'tilt';

export interface ArenaLoading3DOptions {
  text?: string;
  progress?: number | null;
  motionMode?: ArenaLoadingMotionMode;
  speed?: number;
  intensity?: number;
  background?: string | 'transparent';
  showStudioFloor?: boolean;
  showText?: boolean;
  enableOrbit?: boolean;
  enableSoundFeedback?: boolean;
  masterVolume?: number;
  onPulse?: () => void;
  onContextLost?: (lost: boolean) => void;
}

export interface ArenaLoading3DController {
  setMotionMode(mode: ArenaLoadingMotionMode): void;
  setSpeed(speed: number): void;
  setIntensity(intensity: number): void;
  setText(text: string): void;
  setProgress(progress: number | null): void;
  pulse(strength?: number): void;
  setAudioEnabled(enabled: boolean): void;
  setMasterVolume(percent: number): void;
  resetCamera(): void;
  destroy(): void;
}

export const ARENA_LOADING_MOTION_MODES: ArenaLoadingMotionMode[];

export function createArenaLoading3DWidget(
  container: HTMLElement,
  options?: ArenaLoading3DOptions,
): ArenaLoading3DController;
