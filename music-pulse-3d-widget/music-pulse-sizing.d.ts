export type MusicSizePreset = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

export type MusicSizeInput =
  | MusicSizePreset
  | number
  | {
      preset?: MusicSizePreset;
      width?: number | string;
      height?: number | string;
      scale?: number;
    };

export interface MusicAppliedSize {
  width: number | string;
  height: number | string;
  scale: number;
  preset: string;
}

export interface MusicPulse3DSizer {
  setPreset: (presetName: MusicSizePreset) => MusicAppliedSize;
  setDimensions: (width: number | string, height?: number | string) => MusicAppliedSize;
  setScale: (multiplier: number) => MusicAppliedSize;
  makeSmaller: (step?: number) => MusicAppliedSize;
  makeBigger: (step?: number) => MusicAppliedSize;
  getSize: () => MusicAppliedSize;
}

export const MUSIC_SIZE_PRESETS: Record<MusicSizePreset, { width: number | string; height: number | string }>;

export function applyMusicPulse3DSize(container: HTMLElement, size?: MusicSizeInput): MusicAppliedSize;

export function createMusicPulse3DSizer(container: HTMLElement, initialSize?: MusicSizeInput): MusicPulse3DSizer;
