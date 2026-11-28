/**
 * Correct Response Sound (~3.0 seconds)
 * Zero-dependency Web Audio + WAV player for apps, quizzes, and games.
 *
 * Works in two modes seamlessly:
 *  - 'auto' (default): Plays ./correct-response.wav via Web Audio API (cached after first load),
 *    and automatically falls back to the built-in 3.0s studio Web Audio synthesizer if running
 *    offline / from file:// or without the .wav asset.
 *  - 'synth': Pure procedural 3.0s Web Audio celebratory major-9th chime & shimmer pad.
 *  - 'wav': Plays the .wav file directly (via AudioContext buffer or HTMLAudioElement).
 */

export const CORRECT_SOUND_DURATION_SEC = 3.0;

function getDefaultWavUrl() {
  try {
    return new URL('./correct-response.wav', import.meta.url).href;
  } catch {
    return './correct-response.wav';
  }
}

function getAudioContextClass() {
  if (typeof window === 'undefined') return null;
  return window.AudioContext || window.webkitAudioContext || null;
}

/**
 * Create a self-contained controller for the 3-second Correct Response sound.
 */
export function createCorrectResponseSound(userOptions = {}) {
  const options = {
    volume: 0.85, // 0.0 to 1.0 (or pass masterVolume: 0..100)
    masterVolume: undefined,
    mode: 'auto', // 'auto' | 'synth' | 'wav'
    wavUrl: getDefaultWavUrl(),
    muted: false,
    onPlay: null,
    onEnd: null,
    ...userOptions,
  };

  let volume =
    options.masterVolume !== undefined
      ? Math.max(0, Math.min(1, Number(options.masterVolume) / 100))
      : Math.max(0, Math.min(1, Number(options.volume ?? 0.85)));
  let muted = Boolean(options.muted);
  let mode = options.mode || 'auto';
  let wavUrl = options.wavUrl || getDefaultWavUrl();

  let ctx = null;
  let masterGain = null;
  let cachedBuffer = null;
  let loadingPromise = null;
  let activeStops = [];
  let endTimer = null;
  let disposed = false;

  function ensureContext() {
    const AudioCtx = getAudioContextClass();
    if (!AudioCtx) return null;
    if (!ctx) {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0 : volume;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function updateGain() {
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.015);
    }
  }

  async function loadWavBuffer() {
    if (cachedBuffer) return cachedBuffer;
    if (loadingPromise) return loadingPromise;
    const audioCtx = ensureContext();
    if (!audioCtx || typeof fetch === 'undefined') return null;

    loadingPromise = fetch(wavUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((arr) => audioCtx.decodeAudioData(arr))
      .then((decoded) => {
        cachedBuffer = decoded;
        return decoded;
      })
      .catch(() => null)
      .finally(() => {
        loadingPromise = null;
      });

    return loadingPromise;
  }

  function stopCurrent() {
    if (endTimer) {
      clearTimeout(endTimer);
      endTimer = null;
    }
    while (activeStops.length > 0) {
      const fn = activeStops.pop();
      try {
        fn();
      } catch {
        // Ignore already-stopped nodes
      }
    }
  }

  function scheduleEndCallback(durationSec) {
    if (endTimer) clearTimeout(endTimer);
    endTimer = window.setTimeout(() => {
      endTimer = null;
      if (!disposed) {
        options.onEnd?.();
      }
    }, Math.round(durationSec * 1000));
  }

  function playSynth(playVol = 1) {
    const audioCtx = ensureContext();
    if (!audioCtx || !masterGain) return false;
    stopCurrent();

    const now = audioCtx.currentTime;
    const gainScale = Math.max(0, Math.min(1.5, playVol));

    // 1. Sparkling ascending Major-9th arpeggio with harmonic bell partials
    const bellNotes = [
      { time: 0.0, freq: 523.25, amp: 0.24, decay: 0.62, pan: -0.25 }, // C5
      { time: 0.085, freq: 659.25, amp: 0.26, decay: 0.68, pan: -0.1 }, // E5
      { time: 0.17, freq: 783.99, amp: 0.28, decay: 0.78, pan: 0.1 }, // G5
      { time: 0.255, freq: 987.77, amp: 0.28, decay: 0.88, pan: 0.25 }, // B5
      { time: 0.34, freq: 1046.5, amp: 0.31, decay: 1.35, pan: -0.12 }, // C6
      { time: 0.435, freq: 1318.51, amp: 0.34, decay: 2.0, pan: 0.12 }, // E6
      { time: 0.6, freq: 1567.98, amp: 0.11, decay: 1.55, pan: -0.32 }, // G6 sparkle
      { time: 0.8, freq: 2093.0, amp: 0.075, decay: 1.45, pan: 0.32 }, // C7 sparkle
    ];

    bellNotes.forEach((n) => {
      const start = now + n.time;
      const stopAt = Math.min(now + 3.0, start + n.decay + 0.35);
      const panner = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null;
      if (panner) {
        panner.pan.setValueAtTime(n.pan, start);
        panner.connect(masterGain);
      }
      const dest = panner || masterGain;

      const partials = [
        { mult: 1.0, weight: 1.0, type: 'sine', decayMult: 1.0 },
        { mult: 2.0, weight: 0.36, type: 'sine', decayMult: 0.72 },
        { mult: 3.0, weight: 0.14, type: 'triangle', decayMult: 0.52 },
      ];

      partials.forEach((p) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = p.type;
        osc.frequency.setValueAtTime(n.freq * p.mult, start);

        const peak = Math.max(0.0002, n.amp * p.weight * gainScale);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(peak, start + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, Math.min(now + 2.98, start + n.decay * p.decayMult));

        osc.connect(g);
        g.connect(dest);
        osc.start(start);
        osc.stop(stopAt);
        activeStops.push(() => {
          osc.stop();
          osc.disconnect();
        });
      });
    });

    // 2. Warm Cmaj9 sustain pad tail (0.32s -> 3.00s)
    const padVoices = [
      { freq: 261.63, amp: 0.12, pan: -0.18 }, // C4
      { freq: 392.0, amp: 0.095, pan: 0.18 }, // G4
      { freq: 659.25, amp: 0.07, pan: -0.12 }, // E5
      { freq: 987.77, amp: 0.045, pan: 0.12 }, // B5
    ];

    padVoices.forEach((v) => {
      const start = now + 0.32;
      const oscA = audioCtx.createOscillator();
      const oscB = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const g = audioCtx.createGain();
      const panner = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null;

      oscA.type = 'triangle';
      oscB.type = 'sine';
      oscA.frequency.setValueAtTime(v.freq - 0.35, start);
      oscB.frequency.setValueAtTime(v.freq + 0.35, start);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, start);
      filter.frequency.exponentialRampToValueAtTime(680, now + 2.95);

      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(Math.max(0.0002, v.amp * gainScale), start + 0.14);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 2.98);

      oscA.connect(filter);
      oscB.connect(filter);
      filter.connect(g);
      if (panner) {
        panner.pan.setValueAtTime(v.pan, start);
        g.connect(panner);
        panner.connect(masterGain);
      } else {
        g.connect(masterGain);
      }

      oscA.start(start);
      oscB.start(start);
      oscA.stop(now + 3.0);
      oscB.stop(now + 3.0);

      activeStops.push(() => {
        oscA.stop();
        oscB.stop();
        oscA.disconnect();
        oscB.disconnect();
      });
    });

    options.onPlay?.({ mode: 'synth', duration: CORRECT_SOUND_DURATION_SEC });
    scheduleEndCallback(CORRECT_SOUND_DURATION_SEC);
    return true;
  }

  function playBuffer(buffer, playVol = 1) {
    const audioCtx = ensureContext();
    if (!audioCtx || !masterGain || !buffer) return false;
    stopCurrent();

    const source = audioCtx.createBufferSource();
    source.buffer = buffer;

    const clipGain = audioCtx.createGain();
    clipGain.gain.value = Math.max(0, Math.min(1.5, playVol));

    source.connect(clipGain);
    clipGain.connect(masterGain);
    source.start(0);

    activeStops.push(() => {
      source.stop();
      source.disconnect();
    });

    const dur = buffer.duration || CORRECT_SOUND_DURATION_SEC;
    options.onPlay?.({ mode: 'wav', duration: dur });
    scheduleEndCallback(dur);
    return true;
  }

  async function play(playOptions = {}) {
    if (disposed) return false;
    if (muted || volume <= 0.001) return false;

    const effectiveMode = playOptions.mode || mode;
    const playVol = playOptions.volume !== undefined ? Number(playOptions.volume) : 1;

    if (effectiveMode === 'synth') {
      return playSynth(playVol);
    }

    if (cachedBuffer) {
      return playBuffer(cachedBuffer, playVol);
    }

    if (effectiveMode === 'wav') {
      const buf = await loadWavBuffer();
      if (buf) return playBuffer(buf, playVol);
      // Last-resort HTMLAudioElement fallback if decodeAudioData is unavailable
      if (typeof Audio !== 'undefined') {
        stopCurrent();
        const audio = new Audio(wavUrl);
        audio.volume = muted ? 0 : Math.max(0, Math.min(1, volume * playVol));
        activeStops.push(() => {
          audio.pause();
          audio.currentTime = 0;
        });
        options.onPlay?.({ mode: 'wav', duration: CORRECT_SOUND_DURATION_SEC });
        audio.onended = () => options.onEnd?.();
        await audio.play().catch(() => {});
        return true;
      }
      return false;
    }

    // 'auto' mode: try cached/fetch WAV, or play synth immediately if WAV isn't cached yet while warming cache
    const buf = await loadWavBuffer();
    if (buf) {
      return playBuffer(buf, playVol);
    }
    return playSynth(playVol);
  }

  // Warm the WAV buffer silently in the background when running over HTTP
  if (mode !== 'synth' && typeof window !== 'undefined' && window.location?.protocol !== 'file:') {
    loadWavBuffer().catch(() => {});
  }

  return {
    play,
    stop: stopCurrent,
    preload: loadWavBuffer,
    setVolume: (nextVol) => {
      const n = Number(nextVol);
      volume = n > 1 ? Math.max(0, Math.min(1, n / 100)) : Math.max(0, Math.min(1, n));
      updateGain();
    },
    setMasterVolume: (percent) => {
      volume = Math.max(0, Math.min(1, Number(percent) / 100));
      updateGain();
    },
    setMuted: (nextMuted) => {
      muted = Boolean(nextMuted);
      updateGain();
    },
    setMode: (nextMode) => {
      if (nextMode === 'auto' || nextMode === 'synth' || nextMode === 'wav') {
        mode = nextMode;
      }
    },
    setWavUrl: (nextUrl) => {
      wavUrl = nextUrl;
      cachedBuffer = null;
    },
    getState: () => ({
      volume,
      muted,
      mode,
      wavUrl,
      duration: CORRECT_SOUND_DURATION_SEC,
      wavLoaded: Boolean(cachedBuffer),
    }),
    destroy: () => {
      disposed = true;
      stopCurrent();
      if (ctx) {
        ctx.close().catch(() => {});
        ctx = null;
        masterGain = null;
      }
      cachedBuffer = null;
    },
  };
}

let sharedController = null;

/**
 * One-liner helper to play the 3-second Correct Response sound anywhere in an app or game.
 */
export function playCorrectResponseSound(options = {}) {
  if (!sharedController) {
    sharedController = createCorrectResponseSound();
  }
  if (options.volume !== undefined) sharedController.setVolume(options.volume);
  if (options.masterVolume !== undefined) sharedController.setMasterVolume(options.masterVolume);
  return sharedController.play(options);
}
