import { useEffect, useRef } from 'react';
import {
  createArenaIntroVideo,
  type ArenaIntroPhase,
  type ArenaIntroVideoController,
} from '../../arena-intro-video/arena-intro-video.js';
import type {
  ArenaIntroFitMode,
  ArenaIntroFocalPoint,
  ArenaIntroVideoFormat,
} from '../../arena-intro-video/arena-intro-sizing.js';
import {
  ARENA_INTRO_MP4_URL,
  ARENA_INTRO_POSTER_URL,
  ARENA_INTRO_WEBM_URL,
} from '../utils/exportWidgetZip';

export interface ArenaIntroVideoStudioProps {
  format: ArenaIntroVideoFormat;
  fitMode: ArenaIntroFitMode;
  focalPoint: ArenaIntroFocalPoint;
  scale: number;
  muted: boolean;
  loop: boolean;
  playbackRate: number;
  masterVolume: number;
  playToken: number;
  pauseToken: number;
  restartToken: number;
  seekSeconds: number | null;
  onProgress: (info: {
    currentTime: number;
    duration: number;
    progress: number;
    phase: ArenaIntroPhase;
    paused: boolean;
  }) => void;
}

export function ArenaIntroVideoStudio({
  format,
  fitMode,
  focalPoint,
  scale,
  muted,
  loop,
  playbackRate,
  masterVolume,
  playToken,
  pauseToken,
  restartToken,
  seekSeconds,
  onProgress,
}: ArenaIntroVideoStudioProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const ctrlRef = useRef<ArenaIntroVideoController | null>(null);
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const getPhase = (sec: number): ArenaIntroPhase => {
      if (sec < 1.88) return 'rumble-popup';
      if (sec < 3.35) return 'arena-connect-enter';
      return 'unified-loading';
    };

    const controller = createArenaIntroVideo(el, {
      mp4Src: ARENA_INTRO_MP4_URL,
      webmSrc: ARENA_INTRO_WEBM_URL,
      posterSrc: ARENA_INTRO_POSTER_URL,
      format,
      fitMode,
      focalPoint,
      scale,
      autoPlay: true,
      loop,
      muted,
      playbackRate,
      volume: masterVolume,
      showSkipButton: false,
      fadeOutOnEnd: false,
      borderRadius: format === 'fullscreen' ? '0px' : '14px',
      onPlay: () => {
        const st = controller.getState();
        const prog = st.duration ? st.currentTime / st.duration : 0;
        onProgressRef.current({
          currentTime: st.currentTime,
          duration: st.duration,
          progress: prog,
          phase: getPhase(st.currentTime),
          paused: false,
        });
      },
      onPause: () => {
        const st = controller.getState();
        const prog = st.duration ? st.currentTime / st.duration : 0;
        onProgressRef.current({
          currentTime: st.currentTime,
          duration: st.duration,
          progress: prog,
          phase: getPhase(st.currentTime),
          paused: true,
        });
      },
      onTimeUpdate: (ev) => {
        onProgressRef.current({
          ...ev,
          paused: controller.videoElement.paused,
        });
      },
    });

    ctrlRef.current = controller;
    return () => {
      controller.destroy();
      ctrlRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const ctrl = ctrlRef.current;
    if (!ctrl) return;
    ctrl.setFormat(format);
    ctrl.setFitMode(fitMode);
    ctrl.setFocalPoint(focalPoint);
    ctrl.setScale(scale);
    if (mountRef.current) {
      mountRef.current.style.borderRadius = format === 'fullscreen' ? '0px' : '14px';
    }
  }, [format, fitMode, focalPoint, scale]);

  useEffect(() => {
    ctrlRef.current?.setMuted(muted);
  }, [muted]);

  useEffect(() => {
    ctrlRef.current?.setLoop(loop);
  }, [loop]);

  useEffect(() => {
    ctrlRef.current?.setPlaybackRate(playbackRate);
  }, [playbackRate]);

  useEffect(() => {
    ctrlRef.current?.setVolume(masterVolume);
  }, [masterVolume]);

  useEffect(() => {
    if (!playToken) return;
    ctrlRef.current?.play().catch(() => {});
  }, [playToken]);

  useEffect(() => {
    if (!pauseToken) return;
    ctrlRef.current?.pause();
  }, [pauseToken]);

  useEffect(() => {
    if (!restartToken) return;
    ctrlRef.current?.restart().catch(() => {});
  }, [restartToken]);

  useEffect(() => {
    if (seekSeconds === null) return;
    ctrlRef.current?.seek(seekSeconds);
  }, [seekSeconds]);

  const isPhone = format === 'phone-portrait' || format === 'phone-portrait-fill';
  const isFullscreen = format === 'fullscreen';

  return (
    <div
      className={`flex h-full w-full items-center justify-center overflow-hidden ${
        isFullscreen ? 'p-0' : 'px-4 pt-14 pb-32 md:px-10'
      }`}
    >
      <div
        className={`relative flex items-center justify-center transition-all duration-200 ${
          isFullscreen
            ? 'h-full w-full'
            : isPhone
              ? 'rounded-[28px] border-2 border-slate-700/80 bg-[#04060d] p-2.5 shadow-[0_24px_80px_rgba(0,0,0,0.8)]'
              : 'max-h-full max-w-full rounded-2xl border border-white/10 bg-[#04060d] shadow-[0_24px_80px_rgba(0,0,0,0.75)]'
        }`}
        style={
          isFullscreen
            ? undefined
            : {
                maxHeight: 'max(180px, calc(100vh - 210px))',
                maxWidth: 'calc(100vw - 32px)',
              }
        }
      >
        <div
          ref={mountRef}
          className="max-h-full max-w-full shadow-inner"
          style={
            isFullscreen
              ? { width: '100%', height: '100%' }
              : {
                  maxHeight: 'max(168px, calc(100vh - 228px))',
                  maxWidth: 'calc(100vw - 52px)',
                }
          }
        />
      </div>
    </div>
  );
}
