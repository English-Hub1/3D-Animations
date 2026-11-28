export type ArenaLoadingSizePreset = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface ArenaLoadingSizeConfig {
  preset?: ArenaLoadingSizePreset;
  width?: number | string;
  height?: number | string;
  scale?: number;
}

export interface AppliedArenaLoadingSize {
  width: number | string;
  height: number | string;
  scale: number;
  preset: string;
}

export interface ArenaLoading3DSizer {
  setPreset(presetName: ArenaLoadingSizePreset): AppliedArenaLoadingSize;
  setDimensions(width: number | string, height?: number | string): AppliedArenaLoadingSize;
  setScale(multiplier: number): AppliedArenaLoadingSize;
  makeSmaller(step?: number): AppliedArenaLoadingSize;
  makeBigger(step?: number): AppliedArenaLoadingSize;
  getSize(): AppliedArenaLoadingSize;
}

export const ARENA_LOADING_SIZE_PRESETS: Record<
  ArenaLoadingSizePreset,
  { width: number | string; height: number | string }
>;

export function applyArenaLoading3DSize(
  container: HTMLElement,
  size?: ArenaLoadingSizePreset | number | ArenaLoadingSizeConfig,
): AppliedArenaLoadingSize;

export function createArenaLoading3DSizer(
  container: HTMLElement,
  initialSize?: ArenaLoadingSizePreset | number | ArenaLoadingSizeConfig,
): ArenaLoading3DSizer;
