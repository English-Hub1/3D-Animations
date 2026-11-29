import { useEffect, useRef } from 'react';
import {
  createLeaderboardLoading3DWidget,
  type LeaderboardLoading3DController,
  type LeaderboardLoadingMotionMode,
  type LeaderboardPlayerEntry,
  type LeaderboardScrollState,
} from './leaderboard-loading-3d.js';
import {
  createLeaderboardLoading3DSizer,
  type LeaderboardLoadingSizePreset,
} from './leaderboard-loading-sizing.js';

export interface LeaderboardLoading3DWidgetProps {
  title?: string;
  loadingText?: string;
  playersLabel?: string;
  liveLabel?: string;
  yourRank?: string;
  yourPoints?: string;
  progress?: number | null;
  players?: LeaderboardPlayerEntry[];
  motionMode?: LeaderboardLoadingMotionMode;
  speed?: number;
  intensity?: number;
  background?: string | 'transparent';
  showStudioFloor?: boolean;
  enableOrbit?: boolean;
  enableSoundFeedback?: boolean;
  masterVolume?: number;
  sizePreset?: LeaderboardLoadingSizePreset;
  className?: string;
  onScrollChange?: (scroll: LeaderboardScrollState) => void;
  onClick?: () => void;
}

/**
 * Drop-in React wrapper for the living 3D Holographic Leaderboard Loading widget.
 */
export function LeaderboardLoading3DWidget({
  title = 'Leaderboard',
  loadingText = '',
  playersLabel = '2,006 players',
  liveLabel = '1 live',
  yourRank = '#95',
  yourPoints = '1,832 pts',
  progress = null,
  players,
  motionMode = 'stream',
  speed = 1.0,
  intensity = 1.0,
  background = 'transparent',
  showStudioFloor = false,
  enableOrbit = true,
  enableSoundFeedback = true,
  masterVolume = 70,
  sizePreset,
  className = '',
  onScrollChange,
  onClick,
}: LeaderboardLoading3DWidgetProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<LeaderboardLoading3DController | null>(null);
  const onClickRef = useRef(onClick);
  onClickRef.current = onClick;
  const onScrollChangeRef = useRef(onScrollChange);
  onScrollChangeRef.current = onScrollChange;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !sizePreset) return;
    const sizer = createLeaderboardLoading3DSizer(el, sizePreset);
    return () => {
      sizer.destroy();
    };
  }, [sizePreset]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const controller = createLeaderboardLoading3DWidget(el, {
      title,
      loadingText,
      playersLabel,
      liveLabel,
      yourRank,
      yourPoints,
      progress,
      players,
      motionMode,
      speed,
      intensity,
      background,
      showStudioFloor,
      enableOrbit,
      enableSoundFeedback,
      masterVolume,
      onScrollChange: (scroll) => onScrollChangeRef.current?.(scroll),
      onClick: () => onClickRef.current?.(),
    });
    controllerRef.current = controller;

    return () => {
      controller.destroy();
      controllerRef.current = null;
    };
    // Mount once; live updates flow through controller methods below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [background, showStudioFloor, enableOrbit]);

  useEffect(() => {
    controllerRef.current?.setLoadingText(loadingText);
  }, [loadingText]);

  useEffect(() => {
    controllerRef.current?.setPlayersLabel(playersLabel);
  }, [playersLabel]);

  useEffect(() => {
    controllerRef.current?.setLiveLabel(liveLabel);
  }, [liveLabel]);

  useEffect(() => {
    controllerRef.current?.setProgress(progress);
  }, [progress]);

  useEffect(() => {
    controllerRef.current?.setYourRank(yourRank, yourPoints);
  }, [yourRank, yourPoints]);

  useEffect(() => {
    if (players) controllerRef.current?.setPlayers(players);
  }, [players]);

  useEffect(() => {
    controllerRef.current?.setMotionMode(motionMode);
  }, [motionMode]);

  useEffect(() => {
    controllerRef.current?.setSpeed(speed);
  }, [speed]);

  useEffect(() => {
    controllerRef.current?.setIntensity(intensity);
  }, [intensity]);

  useEffect(() => {
    controllerRef.current?.setAudioEnabled(enableSoundFeedback);
  }, [enableSoundFeedback]);

  useEffect(() => {
    controllerRef.current?.setMasterVolume(masterVolume);
  }, [masterVolume]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={
        sizePreset
          ? { position: 'relative' }
          : { width: '100%', height: '100%', minHeight: 220, position: 'relative' }
      }
      aria-label="Interactive animated 3D Leaderboard loading display"
    />
  );
}

export default LeaderboardLoading3DWidget;
