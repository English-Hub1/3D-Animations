import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Download, FileText, Play, Square, Volume2, XCircle } from 'lucide-react';
import {
  createTriviaResponseSounds,
  type SoundPlaybackMode,
  type TriviaResponseSoundsController,
} from '../../trivia-response-sounds/trivia-response-sounds.js';
import {
  CORRECT_SOUND_WAV_URL,
  WRONG_SOUND_WAV_URL,
  type WidgetPackageId,
} from '../utils/exportWidgetZip';

interface TriviaSoundsStudioProps {
  masterVolume: number;
  playbackMode: SoundPlaybackMode;
  activeSound: 'correct' | 'wrong' | null;
  playToken: number;
  playKindRequest: 'correct' | 'wrong' | null;
  stopToken: number;
  onActiveSoundChange: (kind: 'correct' | 'wrong' | null) => void;
  onDownloadZip: (packageId: WidgetPackageId) => void;
  onOpenPackage: (packageId: WidgetPackageId) => void;
  isDownloading: boolean;
}

const CORRECT_BARS = [
  0.28, 0.48, 0.72, 0.88, 0.96, 1.0, 0.92, 0.82, 0.74, 0.65, 0.58, 0.5, 0.44, 0.38, 0.33, 0.28,
  0.24, 0.2, 0.16, 0.12, 0.09, 0.06, 0.04, 0.02,
];

const WRONG_BARS = [
  0.72, 0.84, 0.78, 0.62, 0.74, 0.82, 0.68, 0.56, 0.7, 0.76, 0.86, 0.92, 0.84, 0.72, 0.62, 0.52,
  0.42, 0.34, 0.26, 0.2, 0.14, 0.1, 0.06, 0.03,
];

const SAMPLE_QUIZ = {
  question: 'Which planet in our solar system is the largest?',
  correctAnswer: 'Jupiter',
  options: ['Mars', 'Jupiter', 'Saturn', 'Neptune'],
};

export function TriviaSoundsStudio({
  masterVolume,
  playbackMode,
  activeSound,
  playToken,
  playKindRequest,
  stopToken,
  onActiveSoundChange,
  onDownloadZip,
  onOpenPackage,
  isDownloading,
}: TriviaSoundsStudioProps) {
  const managerRef = useRef<TriviaResponseSoundsController | null>(null);
  const onActiveChangeRef = useRef(onActiveSoundChange);
  onActiveChangeRef.current = onActiveSoundChange;

  const [progress, setProgress] = useState<number>(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<string | null>(null);
  const animStartRef = useRef<number | null>(null);
  const animRafRef = useRef<number>(0);

  useEffect(() => {
    const manager = createTriviaResponseSounds({
      masterVolume,
      mode: playbackMode,
      correctWavUrl: CORRECT_SOUND_WAV_URL,
      wrongWavUrl: WRONG_SOUND_WAV_URL,
      stopPreviousOnPlay: true,
      onPlay: ({ kind }) => {
        onActiveChangeRef.current(kind);
        animStartRef.current = performance.now();
        setProgress(0);
      },
      onEnd: () => {
        onActiveChangeRef.current(null);
        animStartRef.current = null;
        setProgress(0);
      },
    });
    managerRef.current = manager;
    return () => {
      cancelAnimationFrame(animRafRef.current);
      manager.destroy();
      managerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    managerRef.current?.setMasterVolume(masterVolume);
  }, [masterVolume]);

  useEffect(() => {
    managerRef.current?.setMode(playbackMode);
  }, [playbackMode]);

  useEffect(() => {
    if (!playToken || !playKindRequest) return;
    if (playKindRequest === 'correct') {
      managerRef.current?.playCorrect();
    } else {
      managerRef.current?.playWrong();
    }
  }, [playToken, playKindRequest]);

  useEffect(() => {
    if (!stopToken) return;
    managerRef.current?.stopAll();
    onActiveChangeRef.current(null);
    animStartRef.current = null;
    setProgress(0);
  }, [stopToken]);

  useEffect(() => {
    if (!activeSound) {
      cancelAnimationFrame(animRafRef.current);
      setProgress(0);
      return;
    }

    const tick = () => {
      if (animStartRef.current === null) return;
      const elapsed = (performance.now() - animStartRef.current) / 3000;
      const clamped = Math.max(0, Math.min(1, elapsed));
      setProgress(clamped);
      if (clamped < 1) {
        animRafRef.current = requestAnimationFrame(tick);
      }
    };
    animRafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRafRef.current);
  }, [activeSound]);

  const handlePlayCorrect = () => {
    if (activeSound === 'correct') {
      managerRef.current?.stopAll();
      onActiveSoundChange(null);
      return;
    }
    managerRef.current?.playCorrect();
  };

  const handlePlayWrong = () => {
    if (activeSound === 'wrong') {
      managerRef.current?.stopAll();
      onActiveSoundChange(null);
      return;
    }
    managerRef.current?.playWrong();
  };

  const handleQuizPick = (option: string) => {
    setSelectedQuizOption(option);
    const isCorrect = option === SAMPLE_QUIZ.correctAnswer;
    managerRef.current?.playForAnswer(isCorrect);
  };

  return (
    <div className="flex h-full w-full flex-col items-center justify-center overflow-y-auto px-4 pt-16 pb-36 md:px-8">
      <div className="flex w-full max-w-5xl flex-col gap-5">
        {/* Two Individual Sound Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Correct Response Sound Card */}
          <section
            aria-label="Correct Response Sound"
            className={`flex flex-col justify-between gap-4 rounded-2xl border p-6 shadow-2xl transition-colors duration-200 ${
              activeSound === 'correct'
                ? 'border-emerald-400/70 bg-[#10221e]'
                : 'border-white/10 bg-[#12161f]'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold tracking-tight text-white">
                    Correct Response
                  </h2>
                  <p className="font-mono text-xs text-emerald-300/90">
                    correct-response/ · 3.00s · 44.1kHz Stereo
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handlePlayCorrect}
                className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-4 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-400 whitespace-nowrap"
              >
                {activeSound === 'correct' ? (
                  <>
                    <Square className="h-3.5 w-3.5" aria-hidden="true" />
                    Stop
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    Play 3s Sound
                  </>
                )}
              </button>
            </div>

            <p className="text-xs leading-relaxed text-slate-300">
              Celebratory ascending Major-9th bell arpeggio with crystalline octave sparkles and a
              warm Cmaj9 sustain pad tail. Includes{' '}
              <span className="font-mono text-emerald-300">correct-response.wav</span>, JS/TS/React
              code, and <span className="font-mono text-emerald-300">HOW_TO_USE_README.txt</span>.
            </p>

            {/* Animated 3.0s Waveform Bars */}
            <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-3">
              <div className="flex h-14 items-end gap-1">
                {CORRECT_BARS.map((amp, i) => {
                  const barRatio = i / CORRECT_BARS.length;
                  const isActive = activeSound === 'correct' && progress >= barRatio;
                  const pulseBoost =
                    activeSound === 'correct' && Math.abs(progress - barRatio) < 0.09 ? 1.16 : 1;
                  return (
                    <div
                      key={i}
                      className={`flex-1 rounded-sm transition-all duration-150 ${
                        isActive ? 'bg-emerald-400' : 'bg-emerald-500/25'
                      }`}
                      style={{ height: `${Math.min(100, Math.round(amp * 100 * pulseBoost))}%` }}
                    />
                  );
                })}
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>
                  {activeSound === 'correct'
                    ? `${(progress * 3).toFixed(1)}s / 3.0s`
                    : '0.0s / 3.0s'}
                </span>
                <span className="text-emerald-400">
                  {activeSound === 'correct' ? 'Playing...' : 'Ready'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => onDownloadZip('correctSound')}
                disabled={isDownloading}
                className="inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25 disabled:opacity-60 whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download correct-response (.zip)
              </button>
              <button
                type="button"
                onClick={() => onOpenPackage('correctSound')}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap"
              >
                <FileText className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                Code &amp; Readme
              </button>
            </div>
          </section>

          {/* Wrong Response Sound Card */}
          <section
            aria-label="Wrong Response Sound"
            className={`flex flex-col justify-between gap-4 rounded-2xl border p-6 shadow-2xl transition-colors duration-200 ${
              activeSound === 'wrong'
                ? 'border-rose-400/70 bg-[#23121a]'
                : 'border-white/10 bg-[#12161f]'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-400/30 bg-rose-500/15 text-rose-400">
                  <XCircle className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold tracking-tight text-white">
                    Wrong Response
                  </h2>
                  <p className="font-mono text-xs text-rose-300/90">
                    wrong-response/ · 3.00s · 44.1kHz Stereo
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handlePlayWrong}
                className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-rose-500 px-4 text-xs font-bold text-white transition-colors hover:bg-rose-400 whitespace-nowrap"
              >
                {activeSound === 'wrong' ? (
                  <>
                    <Square className="h-3.5 w-3.5" aria-hidden="true" />
                    Stop
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    Play 3s Sound
                  </>
                )}
              </button>
            </div>

            <p className="text-xs leading-relaxed text-slate-300">
              Warm descending game-show brass-synth motif with gentle vibrato glide and deep
              sub-octave decay tail. Includes{' '}
              <span className="font-mono text-rose-300">wrong-response.wav</span>, JS/TS/React code,
              and <span className="font-mono text-rose-300">HOW_TO_USE_README.txt</span>.
            </p>

            {/* Animated 3.0s Waveform Bars */}
            <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-3">
              <div className="flex h-14 items-end gap-1">
                {WRONG_BARS.map((amp, i) => {
                  const barRatio = i / WRONG_BARS.length;
                  const isActive = activeSound === 'wrong' && progress >= barRatio;
                  const pulseBoost =
                    activeSound === 'wrong' && Math.abs(progress - barRatio) < 0.09 ? 1.16 : 1;
                  return (
                    <div
                      key={i}
                      className={`flex-1 rounded-sm transition-all duration-150 ${
                        isActive ? 'bg-rose-400' : 'bg-rose-500/25'
                      }`}
                      style={{ height: `${Math.min(100, Math.round(amp * 100 * pulseBoost))}%` }}
                    />
                  );
                })}
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>
                  {activeSound === 'wrong'
                    ? `${(progress * 3).toFixed(1)}s / 3.0s`
                    : '0.0s / 3.0s'}
                </span>
                <span className="text-rose-400">
                  {activeSound === 'wrong' ? 'Playing...' : 'Ready'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => onDownloadZip('wrongSound')}
                disabled={isDownloading}
                className="inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-rose-400/40 bg-rose-500/15 px-3 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/25 disabled:opacity-60 whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download wrong-response (.zip)
              </button>
              <button
                type="button"
                onClick={() => onOpenPackage('wrongSound')}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap"
              >
                <FileText className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
                Code &amp; Readme
              </button>
            </div>
          </section>
        </div>

        {/* Interactive Quiz Tester + Combined Folder Download */}
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#12161f] px-6 py-4 shadow-xl md:flex-row md:items-center">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              Live Trivia Integration Preview
            </div>
            <p className="mt-1 text-sm font-medium text-white">{SAMPLE_QUIZ.question}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SAMPLE_QUIZ.options.map((option) => {
                const isPicked = selectedQuizOption === option;
                const isRight = option === SAMPLE_QUIZ.correctAnswer;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleQuizPick(option)}
                    className={`cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      isPicked
                        ? isRight
                          ? 'border-emerald-400 bg-emerald-500 text-slate-950'
                          : 'border-rose-400 bg-rose-500 text-white'
                        : 'border-white/10 bg-slate-800/90 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-2 border-t border-white/10 pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-6">
            <div className="font-mono text-xs text-slate-400">
              Folder: <span className="text-slate-200">trivia-response-sounds/</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onDownloadZip('triviaSounds')}
                disabled={isDownloading}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 disabled:opacity-60 whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download Both Sounds (.zip)
              </button>
              <button
                type="button"
                onClick={() => onOpenPackage('triviaSounds')}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap"
              >
                <FileText className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                Inspect All Files
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
