import { PingMeterWidget } from '../../ping-meter-widget/PingMeterWidget';
import type {
  PingMeterState,
  PingMeterTheme,
} from '../../ping-meter-widget/ping-meter.js';
import type { PingMeterPlacement } from '../../ping-meter-widget/ping-meter-sizing.js';

export interface PingMeterStudioProps {
  scale: number;
  theme: PingMeterTheme;
  transparent: boolean;
  backgroundOpacity: number;
  placement: PingMeterPlacement;
  label: string;
  intervalMs: number;
  simulatedPingMs: number | 'offline' | null;
  onPingState: (state: PingMeterState) => void;
}

export function PingMeterStudio({
  scale,
  theme,
  transparent,
  backgroundOpacity,
  placement,
  label,
  intervalMs,
  simulatedPingMs,
  onPingState,
}: PingMeterStudioProps) {
  const isInline = placement === 'inline';

  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden px-4 pt-16 pb-40 md:px-10">
      <div
        className={`relative flex h-[min(52vh,380px)] w-[min(780px,92vw)] items-center justify-center overflow-hidden rounded-2xl border transition-colors duration-200 ${
          theme === 'dark'
            ? 'border-white/10 bg-[#070b14] shadow-[0_24px_80px_rgba(0,0,0,0.75)]'
            : 'border-slate-900/10 bg-[#dfe6f0] shadow-[0_20px_60px_rgba(15,23,42,0.12)]'
        }`}
        style={{
          backgroundImage:
            theme === 'dark'
              ? 'radial-gradient(circle at 20% 20%, rgba(56,189,248,0.12), transparent 55%), linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px)'
              : 'radial-gradient(circle at 20% 20%, rgba(14,165,233,0.14), transparent 55%), linear-gradient(rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.06) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 28px 28px, 28px 28px',
        }}
      >
        <div
          className={`pointer-events-none select-none text-center text-xs font-medium ${
            theme === 'dark' ? 'text-slate-500' : 'text-slate-500'
          }`}
        >
          {isInline
            ? ''
            : 'App / Game Section Preview · HUD Badge pinned inside this section'}
        </div>

        <PingMeterWidget
          scale={scale}
          theme={theme}
          transparent={transparent}
          backgroundOpacity={backgroundOpacity}
          placement={placement}
          positionMode={isInline ? 'relative' : 'absolute'}
          offsetX={18}
          offsetY={18}
          label={label}
          intervalMs={intervalMs}
          simulatedPingMs={simulatedPingMs}
          onPing={onPingState}
          onStatusChange={onPingState}
        />
      </div>
    </div>
  );
}
