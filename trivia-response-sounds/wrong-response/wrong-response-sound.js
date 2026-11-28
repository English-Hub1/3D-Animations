/**
 * Wrong Response Sound (~3.0 seconds)
 * Zero-dependency Web Audio + WAV player for apps, quizzes, and games.
 *
 * Works in two modes seamlessly:
 *  - 'auto' (default): Plays ./wrong-response.wav via Web Audio API (cached after first load),
 *    and automatically falls back to the built-in 3.0s studio Web Audio synthesizer if running
 *    offline / from file:// or without the .wav asset.
 *  - 'synth': Pure procedural 3.0s Web Audio warm descending game-show brass-synth motif.
 *  - 'wav': Plays the .wav file directly (via AudioContext buffer or HTMLAudioElement).
 */

export const WRONG_SOUND_DURATION_SEC = 3.0;

function getDefaultWavUrl() {
  try {
    return new URL('./wrong-response.wav', import.meta.url).href;
  } catch {
    return './wrong-response.wav';
  }
}

function getAudioContextClass() {
  if (typeof window === 'undefined') return null;
  return window.AudioContext || window.webkitAudioContext || null;
}

/**
 * Create a self-contained controller for the 3-second Wrong Response sound.
 */
export function createWrongResponseSound(userOptions = {}) {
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

    function scheduleBrassVoice({
      startSec,
      durSec,
      freqStart,
      freqEnd,
      amp,
      vibratoHz = 0,
      vibratoDepth = 0,
      pan = 0,
    }) {
      const start = now + startSec;
      const stopAt = Math.min(now + 3.0, start + durSec);

      const oscMain = audioCtx.createOscillator();
      const oscWarm = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();
      const panner = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null;

      oscMain.type = 'sawtooth';
      oscWarm.type = 'triangle';

      oscMain.frequency.setValueAtTime(freqStart, start);
      oscMain.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), stopAt - 0.04);
      oscWarm.frequency.setValueAtTime(freqStart * 1.002, start);
      oscWarm.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd * 1.002), stopAt - 0.04);

      if (vibratoHz > 0 && vibratoDepth > 0) {
        const lfo = audioCtx.createOscillator();
        const lfoGain = audioCtx.createGain();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(vibratoHz, start);
        lfoGain.gain.setValueAtTime(0.001, start);
        lfoGain.gain.linearRampToValueAtTime(freqEnd * vibratoDepth, start + 0.25);
        lfo.connect(lfoGain);
        lfoGain.connect(oscMain.frequency);
        lfoGain.connect(oscWarm.frequency);
        lfo.start(start);
        lfo.stop(stopAt);
        activeStops.push(() => {
          lfo.stop();
          lfo.disconnect();
        });
      }

      filter.type = 'lowpass';
      filter.Q.setValueAtTime(1.4, start);
      filter.frequency.setValueAtTime(Math.max(420, freqStart * 3.8), start);
      filter.frequency.exponentialRampToValueAtTime(Math.max(180, freqEnd * 2.1), stopAt);

      const peak = Math.max(0.0002, amp * gainScale);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(peak, start + 0.022);
      gain.gain.setValueAtTime(peak * 0.88, start + durSec * 0.62);
      gain.gain.exponentialRampToValueAtTime(0.0001, stopAt);

      const mainMix = audioCtx.createGain();
      const warmMix = audioCtx.createGain();
      mainMix.gain.value = 0.52;
      warmMix.gain.value = 0.65;

      oscMain.connect(mainMix);
      oscWarm.connect(warmMix);
      mainMix.connect(filter);
      warmMix.connect(filter);
      filter.connect(gain);

      if (panner) {
        panner.pan.setValueAtTime(pan, start);
        gain.connect(panner);
        panner.connect(masterGain);
      } else {
        gain.connect(masterGain);
      }

      oscMain.start(start);
      oscWarm.start(start);
      oscMain.stop(stopAt);
      oscWarm.stop(stopAt);

      activeStops.push(() => {
        oscMain.stop();
        oscWarm.stop();
        oscMain.disconnect();
        oscWarm.disconnect();
      });
    }

    // Descending game-show wrong answer motif (3.00s total)
    scheduleBrassVoice({ startSec: 0.0, durSec: 0.36, freqStart: 174.61, freqEnd: 171.0, amp: 0.34, pan: -0.14 });
    scheduleBrassVoice({ startSec: 0.0, durSec: 0.34, freqStart: 246.94, freqEnd: 242.0, amp: 0.11, pan: 0.18 });

    scheduleBrassVoice({ startSec: 0.32, durSec: 0.38, freqStart: 155.56, freqEnd: 152.0, amp: 0.34, pan: 0.14 });
    scheduleBrassVoice({ startSec: 0.32, durSec: 0.36, freqStart: 220.0, freqEnd: 215.0, amp: 0.1, pan: -0.18 });

    scheduleBrassVoice({
      startSec: 0.66,
      durSec: 0.44,
      freqStart: 146.83,
      freqEnd: 142.0,
      amp: 0.32,
      vibratoHz: 4.5,
      vibratoDepth: 0.006,
      pan: -0.1,
    });
    scheduleBrassVoice({
      startSec: 0.66,
      durSec: 0.42,
      freqStart: 207.65,
      freqEnd: 201.0,
      amp: 0.09,
      vibratoHz: 4.5,
      vibratoDepth: 0.006,
      pan: 0.14,
    });

    // Final expressive descending slide C3 -> G2 + sub-octave through 3.00s
    scheduleBrassVoice({
      startSec: 1.04,
      durSec: 1.96,
      freqStart: 130.81,
      freqEnd: 98.0,
      amp: 0.38,
      vibratoHz: 5.2,
      vibratoDepth: 0.014,
      pan: 0,
    });
    scheduleBrassVoice({
      startSec: 1.04,
      durSec: 1.96,
      freqStart: 65.41,
      freqEnd: 49.0,
      amp: 0.18,
      vibratoHz: 5.2,
      vibratoDepth: 0.01,
      pan: 0,
    });

    options.onPlay?.({ mode: 'synth', duration: WRONG_SOUND_DURATION_SEC });
    scheduleEndCallback(WRONG_SOUND_DURATION_SEC);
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

    const dur = buffer.duration || WRONG_SOUND_DURATION_SEC;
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
      if (typeof Audio !== 'undefined') {
        stopCurrent();
        const audio = new Audio(wavUrl);
        audio.volume = muted ? 0 : Math.max(0, Math.min(1, volume * playVol));
        activeStops.push(() => {
          audio.pause();
          audio.currentTime = 0;
        });
        options.onPlay?.({ mode: 'wav', duration: WRONG_SOUND_DURATION_SEC });
        audio.onended = () => options.onEnd?.();
        await audio.play().catch(() => {});
        return true;
      }
      return false;
    }

    const buf = await loadWavBuffer();
    if (buf) {
      return playBuffer(buf, playVol);
    }
    return playSynth(playVol);
  }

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
      duration: WRONG_SOUND_DURATION_SEC,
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
 * One-liner helper to play the 3-second Wrong Response sound anywhere in an app or game.
 */
export function playWrongResponseSound(options = {}) {
  if (!sharedController) {
    sharedController = createWrongResponseSound();
  }
  if (options.volume !== undefined) sharedController.setVolume(options.volume);
  if (options.masterVolume !== undefined) sharedController.setMasterVolume(options.masterVolume);
  return sharedController.play(options);
}
