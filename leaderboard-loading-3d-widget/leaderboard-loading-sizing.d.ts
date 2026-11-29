export type LeaderboardLoadingSizePreset = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface LeaderboardLoadingSizeConfig {
  preset?: LeaderboardLoadingSizePreset;
  width?: number | string;
  height?: number | string;
  scale?: number;
}

export interface AppliedLeaderboardLoadingSize {
  width: number | string;
  height: number | string;
  scale: number;
  preset: string;
}

export interface LeaderboardLoading3DSizer {
  setPreset(presetName: LeaderboardLoadingSizePreset): AppliedLeaderboardLoadingSize;
  setDimensions(width: number | string, height?: number | string): AppliedLeaderboardLoadingSize;
  setScale(multiplier: number): AppliedLeaderboardLoadingSize;
  makeSmaller(step?: number): AppliedLeaderboardLoadingSize;
  makeBigger(step?: number): AppliedLeaderboardLoadingSize;
  getSize(): AppliedLeaderboardLoadingSize;
}

export const LEADERBOARD_LOADING_SIZE_PRESETS: Record<
  LeaderboardLoadingSizePreset,
  { width: number | string; height: number | string }
>;

export function applyLeaderboardLoading3DSize(
  container: HTMLElement,
  size?: LeaderboardLoadingSizePreset | number | LeaderboardLoadingSizeConfig,
): AppliedLeaderboardLoadingSize;

export function createLeaderboardLoading3DSizer(
  container: HTMLElement,
  initialSize?: LeaderboardLoadingSizePreset | number | LeaderboardLoadingSizeConfig,
): LeaderboardLoading3DSizer;
