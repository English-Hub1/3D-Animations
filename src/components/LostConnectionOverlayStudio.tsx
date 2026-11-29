import { useCallback, useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import { LostConnectionOverlay } from '../../lost-connection-overlay/LostConnectionOverlay';
import type {
  LostConnectionOverlayState,
  LostConnectionReason,
} from '../../lost-connection-overlay/lost-connection-overlay.js';
import {
  LOST_CONNECTION_MP4_URL,
  LOST_CONNECTION_POSTER_URL,
  LOST_CONNECTION_WEBM_URL,
} from '../utils/exportWidgetZip';

export interface LostConnectionOverlayStudioProps {
  device: 'desktop' | 'phone';
  scale: number;
  transparent: boolean;
  backgroundOpacity: number;
  simulatedState: LostConnectionReason | 'online' | null;
  onOverlayStateChange: (state: LostConnectionOverlayState) => void;
}

export function LostConnectionOverlayStudio({
  device,
  scale,
  transparent,
  backgroundOpacity,
  simulatedState,
  onOverlayStateChange,
}: LostConnectionOverlayStudioProps) {
  const [liveState, setLiveState] = useState<LostConnectionOverlayState | null>(null);

  const handleStateChange = useCallback(
    (st: LostConnectionOverlayState) => {
      setLiveState(st);
      onOverlayStateChange(st);
    },
    [onOverlayStateChange],
  );

  const isPhone = device === 'phone';
  const isOnline = liveState ? liveState.online && liveState.networkQuality !== 'offline' : true;

  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden px-4 pt-16 pb-36 md:px-10">
      <div
        className={`relative flex flex-col overflow-hidden bg-[#0c111b] text-slate-100 shadow-[0_28px_84px_rgba(0,0,0,0.8)] ${
          isPhone
            ? 'aspect-[9/16] h-[min(72vh,620px)] max-h-full w-auto max-w-[92vw] rounded-[30px] border-2 border-slate-700/80'
            : 'h-[min(70vh,580px)] w-full max-w-[980px] rounded-2xl border border-white/10'
        }`}
      >
        {/* Simulated Host App Behind the Lost Connection Overlay */}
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
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-white">
              Instant Lost Connection Guard
            </h2>
            <p className="mt-1 max-w-lg text-sm text-slate-400 leading-relaxed">
              This standalone package monitors connection status and ping probes in the background.
              When internet drops or turns unstable, it displays immediately as a silent fullscreen
              overlay without transitions, can be made transparent over your app background, and
              resizes smaller or bigger with{' '}
              <span className="font-mono text-sky-300">lost-connection-sizing.js</span>.
            </p>
          </div>

          <div className={`grid gap-3 ${isPhone ? 'grid-cols-1' : 'grid-cols-3'}`}>
            <div className="rounded-xl border border-white/10 bg-[#121928] p-4">
              <div className="text-xs text-slate-400">Connection Status</div>
              <div className="mt-1 font-mono text-base font-semibold text-white">
                {liveState?.visible ? liveState.reason : 'Online (Standby)'}
              </div>
              <div className="mt-1 text-xs text-slate-400">Zero-transition instant switch</div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#121928] p-4">
              <div className="text-xs text-slate-400">Fullscreen Overlay</div>
              <div className="mt-1 font-mono text-base font-semibold text-sky-400 tabular-nums">
                {transparent ? 'Transparent' : `${Math.round(backgroundOpacity * 100)}% BG`} ·{' '}
                {Math.round(scale * 100)}%
              </div>
              <div className="mt-1 text-xs text-slate-400">Controlled via lost-connection-sizing.js</div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#12161f] p-4">
              <div className="text-xs text-slate-400">Offline Video Cache</div>
              <div className="mt-1 font-mono text-base font-semibold text-emerald-400">
                Blob Preloaded
              </div>
              <div className="mt-1 text-xs text-slate-400">Silent playback even offline</div>
            </div>
          </div>
        </div>

        <LostConnectionOverlay
          contained
          mp4Src={LOST_CONNECTION_MP4_URL}
          webmSrc={LOST_CONNECTION_WEBM_URL}
          posterSrc={LOST_CONNECTION_POSTER_URL}
          format={isPhone ? 'phone-portrait' : 'desktop-landscape'}
          scale={scale}
          transparent={transparent}
          backgroundOpacity={backgroundOpacity}
          autoDetectNetwork={true}
          allowDismiss={true}
          simulatedState={simulatedState}
          onStateChange={handleStateChange}
        />
      </div>
    </div>
  );
}
