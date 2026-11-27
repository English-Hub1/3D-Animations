export interface MusicPulse3DOptions {
  baseSpeed?: number;
  loudnessSensitivity?: number;
  background?: string | 'transparent';
  showStudioFloor?: boolean;
  enableOrbit?: boolean;
  enableSoundFeedback?: boolean;
  masterVolume?: number;
  onLoudness?: (loudness: number, speedMultiplier: number) => void;
  onClick?: (meta: { loudness: number }) => void;
  onContextLost?: (lost: boolean) => void;
}

export interface MusicPulse3DController {
  connectAudioElement: (audioEl: HTMLMediaElement) => void;
  connectAudioNode: (node: AudioNode) => void;
  connectStream: (stream: MediaStream) => MediaStreamAudioSourceNode | null;
  setLoudness: (level01: number | null) => void;
  clearManualLoudness: () => void;
  setDemoSongPlaying: (playing: boolean) => void;
  setBaseSpeed: (nextSpeed: number) => void;
  setSensitivity: (nextSensitivity: number) => void;
  setMasterVolume: (percent: number) => void;
  setAudioEnabled: (enabled: boolean) => void;
  pulse: () => void;
  resetCamera: () => void;
  destroy: () => void;
}

export declare function createMusicPulse3DWidget(
  container: HTMLElement,
  options?: MusicPulse3DOptions,
): MusicPulse3DController;
