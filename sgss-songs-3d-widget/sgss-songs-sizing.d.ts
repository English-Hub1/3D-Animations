export type SgssSizePreset = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

export type SgssSizeInput =
  | SgssSizePreset
  | number
  | {
      preset?: SgssSizePreset;
      width?: number | string;
      height?: number | string;
      scale?: number;
    };

export interface SgssAppliedSize {
  width: number | string;
  height: number | string;
  scale: number;
  preset: string;
}

export interface SgssSongs3DSizer {
  setPreset: (presetName: SgssSizePreset) => SgssAppliedSize;
  setDimensions: (width: number | string, height?: number | string) => SgssAppliedSize;
  setScale: (multiplier: number) => SgssAppliedSize;
  makeSmaller: (step?: number) => SgssAppliedSize;
  makeBigger: (step?: number) => SgssAppliedSize;
  getSize: () => SgssAppliedSize;
}

export const SGSS_SIZE_PRESETS: Record<SgssSizePreset, { width: number | string; height: number | string }>;

export function applySgssSongs3DSize(container: HTMLElement, size?: SgssSizeInput): SgssAppliedSize;

export function createSgssSongs3DSizer(container: HTMLElement, initialSize?: SgssSizeInput): SgssSongs3DSizer;
