export interface ImageVolumeOptions {
  imageSrc?: string;
  initialVolume?: number;
  step?: number;
  enableSoundFeedback?: boolean;
  onChange?: (volume: number, meta: { muted: boolean; source: string }) => void;
}

export interface ImageVolumeController {
  getVolume: () => number;
  setVolume: (next: number) => void;
  destroy: () => void;
}

export declare function createImageVolumeWidget(
  container: HTMLElement,
  options?: ImageVolumeOptions,
): ImageVolumeController;
