export interface SgssImageOptions {
  imageSrc?: string;
  enableSoundFeedback?: boolean;
  masterVolume?: number;
  speed?: number;
  onClick?: () => void;
}

export interface SgssImageController {
  pulse: () => void;
  setSpeed: (nextSpeed: number) => void;
  setMasterVolume: (percent: number) => void;
  destroy: () => void;
}

export declare function createSgssSongsImageWidget(
  container: HTMLElement,
  options?: SgssImageOptions,
): SgssImageController;
