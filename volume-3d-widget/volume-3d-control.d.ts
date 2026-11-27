export type VolumeClickMode = 'smart' | 'step-up' | 'cycle';

export interface VolumeChangeMeta {
  muted: boolean;
  source: string;
}

export interface Volume3DOptions {
  initialVolume?: number;
  step?: number;
  clickMode?: VolumeClickMode;
  background?: string | 'transparent';
  showStudioFloor?: boolean;
  enableOrbit?: boolean;
  enableSoundFeedback?: boolean;
  onChange?: (volume: number, meta: VolumeChangeMeta) => void;
  onHoverZone?: (zone: string | null) => void;
  onContextLost?: (lost: boolean) => void;
}

export interface Volume3DController {
  getVolume: () => number;
  isMuted: () => boolean;
  setVolume: (next: number, playFeedback?: boolean) => void;
  increase: (amount?: number) => void;
  decrease: (amount?: number) => void;
  toggleMute: () => void;
  setClickMode: (mode: VolumeClickMode) => void;
  setAudioEnabled: (enabled: boolean) => void;
  setTestLoopPlaying: (playing: boolean) => void;
  resetCamera: () => void;
  destroy: () => void;
}

export declare function createVolume3DWidget(
  container: HTMLElement,
  options?: Volume3DOptions,
): Volume3DController;
