import { useCallback, useRef, useState } from 'react';
import { RefreshCw, Wifi, WifiOff } from 'lucide-react';
import { ArenaSyncOverlay } from '../../arena-sync-overlay/ArenaSyncOverlay';
import type {
  ArenaSyncOverlayController,
  ArenaSyncOverlayMode,
  ArenaSyncOverlayState,
  ArenaSyncReason,
} from '../../arena-sync-overlay/arena-sync-overlay.js';
import {
  ARENA_INTRO_MP4_URL,
  ARENA_INTRO_POSTER_URL,
  ARENA_INTRO_WEBM_URL,
} from '../utils/exportWidgetZip';

export interface ArenaSyncOverlayStudioProps {
  mode: ArenaSyncOverlayMode;
  device: 'desktop' | 'phone';
  muted: boolean;
  simulatedState: ArenaSyncReason | 'online' | null;
  syncTitle: string;
  syncMessage: string;
  onOverlayStateChange: (state: ArenaSyncOverlayState) => void;
  onSelectSimulatedState: (next: ArenaSyncReason | 'online' | null) => void;
}

export function ArenaSyncOverlayStudio({
  mode,
  device,
  muted,
  simulatedState,
  syncTitle,
  syncMessage,
  onOverlayStateChange,
  onSelectSimulatedState,
}: ArenaSyncOverlayStudioProps) {
  const ctrlRef = useRef<ArenaSyncOverlayController | null>(null);
  const [liveState, setLiveState] = useState<ArenaSyncOverlayState | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string>('Just now');

  const handleStateChange = useCallback(
    (st: ArenaSyncOverlayState) => {
      setLiveState(st);
      onOverlayStateChange(st);
    },
    [onOverlayStateChange],
  );

  const handleRunRealSyncDemo = () => {
    onSelectSimulatedState(null);
    ctrlRef.current
      ?.trackSync(
        new Promise((resolve) => window.setTimeout(resolve, 3600)),
        syncTitle || 'Background Sync in Progress',
        syncMessage || 'Synchronizing arena questions and player rankings...',
      )
      .then(() => {
        setLastSyncedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      });
  };

  const isPhone = device === 'phone';
  const isOnline = liveState ? liveState.online && liveState.networkQuality !== 'offline' : true;

  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden px-4 pt-16 pb-36 md:px-10">
      <div
        className={`relative flex flex-col overflow-hidden bg-[#0c111b] text-slate-100 shadow-[0_28px_84px_rgba(0,0,0,0.8)] transition-all duration-200 ${
          isPhone
            ? 'aspect-[9/16] h-[min(72vh,620px)] max-h-full w-auto max-w-[92vw] rounded-[30px] border-2 border-slate-700/80'
            : 'h-[min(70vh,580px)] w-full max-w-[980px] rounded-2xl border border-white/10'
        }`}
      >
        {/* Simulated Host App Behind the Overlay */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#101624] px-5 py-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-display text-sm font-bold tracking-tight text-white whitespace-nowrap">
              Trivia Rumble Arena
            </span>
            <span className="text-xs text-slate-400 truncate">Host App Preview</span>
          </div>

          <div className="flex items-center gap-2 shrink-0 text-xs">
            {isOnline ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
                Connected
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-rose-400 font-medium">
                <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
                Offline
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-5 overflow-y-auto p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight text-white">
                Live Arena Lobby
              </h2>
              <p className="mt-1 max-w-md text-sm text-slate-400 leading-relaxed">
                This host screen stays ready underneath. Whenever the app boots, runs a background
                sync, loses internet, or hits weak connectivity, the <span className="font-mono text-sky-300">arena-intro-video</span> overlay pops up automatically.
              </p>
            </div>

            <button
              type="button"
              onClick={handleRunRealSyncDemo}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Run 3.6s Background Sync
            </button>
          </div>

          <div className={`grid gap-3 ${isPhone ? 'grid-cols-1' : 'grid-cols-3'}`}>
            <div className="rounded-xl border border-white/10 bg-[#121928] p-4">
              <div className="text-xs text-slate-400">Active Match</div>
              <div className="mt-1 font-display text-base font-semibold text-white">
                Science &amp; Space Round 4
              </div>
              <div className="mt-1 text-xs text-slate-400 tabular-nums">12 players synced</div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#121928] p-4">
              <div className="text-xs text-slate-400">Last Sync</div>
              <div className="mt-1 font-mono text-base font-semibold text-sky-400 tabular-nums">
                {lastSyncedAt}
              </div>
              <div className="mt-1 text-xs text-slate-400">Auto-recovers on drop</div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#121928] p-4">
              <div className="text-xs text-slate-400">Overlay Trigger</div>
              <div className="mt-1 font-mono text-base font-semibold text-slate-200">
                {liveState?.visible ? liveState.reason : 'Standby (Ready)'}
              </div>
              <div className="mt-1 text-xs text-slate-400">
                {liveState?.mode === 'widget' ? 'Floating Corner Widget' : 'Full Overlay'}
              </div>
            </div>
          </div>
        </div>

        {/* Contained ArenaSyncOverlay running live inside the preview frame */}
        <ArenaSyncOverlay
          contained
          mp4Src={ARENA_INTRO_MP4_URL}
          webmSrc={ARENA_INTRO_WEBM_URL}
          posterSrc={ARENA_INTRO_POSTER_URL}
          mode={mode}
          format={isPhone ? 'phone-portrait' : 'desktop-landscape'}
          muted={muted}
          showOnBoot={false}
          appReady={true}
          syncTitle={syncTitle}
          syncMessage={syncMessage}
          autoDetectNetwork={true}
          allowDismiss={true}
          showModeSwitch={true}
          simulatedState={simulatedState}
          onStateChange={handleStateChange}
          onControllerReady={(ctrl) => {
            ctrlRef.current = ctrl;
          }}
        />
      </div>
    </div>
  );
}
