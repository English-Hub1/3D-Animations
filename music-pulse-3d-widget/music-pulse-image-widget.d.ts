export interface MusicPulseImageOptions {
  imageSrc?: string;
  baseSpeed?: number;
  loudnessSensitivity?: number;
  onLoudness?: (loudness: number, speedMultiplier: number) => void;
  onClick?: (meta: { loudness: number }) => void;
}

export interface MusicPulseImageController {
  connectAudioElement: (audioEl: HTMLMediaElement) => void;
  setLoudness: (val: number | null) => void;
  setBaseSpeed: (s: number) => void;
  setSensitivity: (s: number) => void;
  destroy: () => void;
}

export declare function createMusicPulseImageWidget(
  container: HTMLElement,
  options?: MusicPulseImageOptions,
): MusicPulseImageController;
