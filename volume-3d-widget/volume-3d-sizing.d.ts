export type VolumeSizePreset = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

export type VolumeSizeInput =
  | VolumeSizePreset
  | number
  | {
      preset?: VolumeSizePreset;
      width?: number | string;
      height?: number | string;
      scale?: number;
    };

export interface VolumeAppliedSize {
  width: number | string;
  height: number | string;
  scale: number;
  preset: string;
}

export interface Volume3DSizer {
  setPreset: (presetName: VolumeSizePreset) => VolumeAppliedSize;
  setDimensions: (width: number | string, height?: number | string) => VolumeAppliedSize;
  setScale: (multiplier: number) => VolumeAppliedSize;
  makeSmaller: (step?: number) => VolumeAppliedSize;
  makeBigger: (step?: number) => VolumeAppliedSize;
  getSize: () => VolumeAppliedSize;
}

export const VOLUME_SIZE_PRESETS: Record<VolumeSizePreset, { width: number | string; height: number | string }>;

export function applyVolume3DSize(container: HTMLElement, size?: VolumeSizeInput): VolumeAppliedSize;

export function createVolume3DSizer(container: HTMLElement, initialSize?: VolumeSizeInput): Volume3DSizer;
