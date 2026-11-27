export type SgssMotionMode = 'wave' | 'pulse' | 'orbit';

export interface SgssClickEvent {
  letterIndex: number;
  char?: string;
}

export interface SgssSongs3DOptions {
  motionMode?: SgssMotionMode;
  speed?: number;
  background?: string | 'transparent';
  showStudioFloor?: boolean;
  enableOrbit?: boolean;
  enableSoundFeedback?: boolean;
  masterVolume?: number;
  onClick?: (event: SgssClickEvent) => void;
  onLetterClick?: (char: string, index: number) => void;
  onContextLost?: (lost: boolean) => void;
}

export interface SgssSongs3DController {
  setMotionMode: (mode: SgssMotionMode) => void;
  setSpeed: (nextSpeed: number) => void;
  setAudioEnabled: (enabled: boolean) => void;
  setMasterVolume: (percent: number) => void;
  setGroovePlaying: (playing: boolean) => void;
  pulse: (letterIndex?: number) => void;
  resetCamera: () => void;
  destroy: () => void;
}

export declare function createSgssSongs3DWidget(
  container: HTMLElement,
  options?: SgssSongs3DOptions,
): SgssSongs3DController;
