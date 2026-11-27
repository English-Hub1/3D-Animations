/**
 * Zero-dependency 2.5D Audio-Reactive Image Widget for Music / Songs Apps.
 * Uses assets/music-pulse-badge.jfif with motion speed, neon pulse, and glow
 * dynamically scaled by song loudness from an <audio> element or manual value.
 */
export function createMusicPulseImageWidget(container, userOptions = {}) {
  if (!container) {
    throw new Error('createMusicPulseImageWidget requires a valid DOM container element.');
  }

  const options = {
    imageSrc: './assets/music-pulse-badge.jfif',
    baseSpeed: 1.0,
    loudnessSensitivity: 1.0,
    onLoudness: null,
    onClick: null,
    ...userOptions,
  };

  let baseSpeed = Number(options.baseSpeed) || 1.0;
  let sensitivity = Number(options.loudnessSensitivity) || 1.0;
  let manualLoudness = null;
  let smoothedLoudness = 0;
  let pointerTiltX = 0;
  let pointerTiltY = 0;
  let audioCtx = null;
  let analyser = null;
  let timeData = null;
  const connected = new WeakMap();
  let disposed = false;
  let rafId = 0;

  function ensureAnalyser() {
    if (typeof window === 'undefined') return null;
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      audioCtx = new AudioCtx();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.connect(audioCtx.destination);
      timeData = new Uint8Array(analyser.fftSize);
    }
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  const root = document.createElement('div');
  root.style.cssText = [
    'position: relative',
    'width: 100%',
    'height: 100%',
    'display: flex',
    'align-items: center',
    'justify-content: center',
    'perspective: 1100px',
    'user-select: none',
  ].join(';');

  const stage = document.createElement('div');
  stage.style.cssText = [
    'position: relative',
    'width: min(100%, 620px)',
    'aspect-ratio: 4 / 3',
    'border-radius: 20px',
    'overflow: hidden',
    'cursor: pointer',
    'box-shadow: 0 24px 70px rgba(56, 189, 248, 0.22)',
    'transform-style: preserve-3d',
    'will-change: transform',
  ].join(';');

  const img = document.createElement('img');
  img.src = options.imageSrc;
  img.alt = 'Audio-Reactive 3D Music Badge';
  img.draggable = false;
  img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
  stage.appendChild(img);

  const glow = document.createElement('div');
  glow.style.cssText = [
    'position: absolute',
    'inset: 0',
    'pointer-events: none',
    'background: radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.25), rgba(236, 72, 153, 0.16) 45%, transparent 72%)',
    'opacity: 0.2',
  ].join(';');
  stage.appendChild(glow);

  stage.addEventListener('pointermove', (e) => {
    const rect = stage.getBoundingClientRect();
    pointerTiltX = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    pointerTiltY = -((e.clientY - rect.top) / rect.height - 0.5) * 10;
  });

  stage.addEventListener('pointerleave', () => {
    pointerTiltX = 0;
    pointerTiltY = 0;
  });

  stage.addEventListener('click', () => {
    options.onClick?.({ loudness: smoothedLoudness });
  });

  root.appendChild(stage);
  container.appendChild(root);

  let last = performance.now();
  let phase = 0;

  function animate(now) {
    if (disposed) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;

    let rawLoudness = 0;
    if (typeof manualLoudness === 'number') {
      rawLoudness = manualLoudness;
    } else if (analyser && timeData) {
      analyser.getByteTimeDomainData(timeData);
      let sumSq = 0;
      for (let i = 0; i < timeData.length; i++) {
        const v = (timeData[i] - 128) / 128;
        sumSq += v * v;
      }
      rawLoudness = Math.min(1, Math.sqrt(sumSq / timeData.length) * 3.1);
    }

    const target = Math.min(1, rawLoudness * sensitivity);
    smoothedLoudness += (target - smoothedLoudness) * Math.min(1, dt * 12);

    const speedMult = baseSpeed * (0.28 + smoothedLoudness * 2.65);
    phase += dt * speedMult;
    options.onLoudness?.(smoothedLoudness, speedMult);

    const floatY = Math.sin(phase * 1.8) * (4 + smoothedLoudness * 10);
    const rotX = Math.sin(phase * 1.1) * (2 + smoothedLoudness * 6) + pointerTiltY;
    const rotY = Math.cos(phase * 0.9) * (3 + smoothedLoudness * 8) + pointerTiltX;
    const scale = 1 + smoothedLoudness * 0.055 + Math.sin(phase * 2.4) * 0.01;

    stage.style.transform = `translateY(${floatY.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    img.style.filter = `brightness(${(0.95 + smoothedLoudness * 0.35).toFixed(2)}) saturate(${(1 + smoothedLoudness * 0.35).toFixed(2)})`;
    glow.style.opacity = (0.15 + smoothedLoudness * 0.7).toFixed(2);

    rafId = requestAnimationFrame(animate);
  }
  rafId = requestAnimationFrame(animate);

  return {
    connectAudioElement: (audioEl) => {
      const ctx = ensureAnalyser();
      if (!ctx || !analyser || !audioEl) return;
      if (!connected.has(audioEl)) {
        const src = ctx.createMediaElementSource(audioEl);
        connected.set(audioEl, src);
        src.connect(analyser);
      }
    },
    setLoudness: (val) => {
      manualLoudness = val === null ? null : Math.max(0, Math.min(1, Number(val) || 0));
    },
    setBaseSpeed: (s) => {
      baseSpeed = Math.max(0.2, Math.min(2.5, Number(s) || 1.0));
    },
    setSensitivity: (s) => {
      sensitivity = Math.max(0.2, Math.min(2.5, Number(s) || 1.0));
    },
    destroy: () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (audioCtx) audioCtx.close().catch(() => {});
      if (root.parentElement === container) container.removeChild(root);
    },
  };
}
