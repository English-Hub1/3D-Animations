/**
 * Zero-dependency 2.5D Living Image Widget for "Connecting to the Arena" Loading 3D.
 * Uses assets/arena-loading-badge.jfif with continuous orbital energy ring glow,
 * gyroscopic breathing motion ('gyro' | 'pulse' | 'warp' | 'tilt'), metallic sheen,
 * cursor parallax tilt, and optional live progress readout (no Three.js required).
 */
export function createArenaLoadingImageWidget(container, userOptions = {}) {
  if (!container) {
    throw new Error('createArenaLoadingImageWidget requires a valid DOM container element.');
  }

  const options = {
    imageSrc: './assets/arena-loading-badge.jfif',
    text: '',
    progress: null,
    motionMode: 'gyro', // 'gyro' | 'pulse' | 'warp' | 'tilt'
    speed: 1.0,
    intensity: 1.0,
    enableSoundFeedback: true,
    masterVolume: 75,
    onPulse: null,
    ...userOptions,
  };

  let audioCtx = null;
  let volume = Math.max(0, Math.min(1, options.masterVolume / 100));
  let motionMode = options.motionMode;
  let speed = Math.max(0.2, Math.min(2.8, Number(options.speed) || 1.0));
  let intensity = Math.max(0.2, Math.min(2.2, Number(options.intensity) || 1.0));
  let audioEnabled = Boolean(options.enableSoundFeedback);
  let pointerTiltX = 0;
  let pointerTiltY = 0;
  let pulseBoost = 0;
  let disposed = false;
  let rafId = 0;

  function playChime() {
    if (!audioEnabled || typeof window === 'undefined' || volume <= 0.001) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      [392.0, 523.25, 659.25, 783.99].forEach((freq, i) => {
        const now = audioCtx.currentTime + i * 0.05;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.07 * volume, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.32);
      });
    } catch {
      // Ignore audio restriction errors
    }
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
    'width: min(100%, 760px)',
    'aspect-ratio: 16 / 9',
    'border-radius: 18px',
    'overflow: hidden',
    'border: 1px solid rgba(125, 211, 252, 0.3)',
    'box-shadow: 0 24px 60px rgba(3, 7, 18, 0.65)',
    'transform-style: preserve-3d',
    'will-change: transform',
    'cursor: pointer',
  ].join(';');

  const img = document.createElement('img');
  img.src = options.imageSrc;
  img.alt = 'Connecting to the Arena 3D Loading Emblem';
  img.draggable = false;
  img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
  stage.appendChild(img);

  // Rotating cyan plasma aura halo centered over the rings
  const halo = document.createElement('div');
  halo.style.cssText = [
    'position: absolute',
    'left: 50%',
    'top: 43%',
    'width: 44%',
    'aspect-ratio: 1 / 1',
    'border-radius: 9999px',
    'pointer-events: none',
    'mix-blend-mode: screen',
    'background: conic-gradient(from 0deg, rgba(56,189,248,0) 0deg, rgba(125,211,252,0.55) 75deg, rgba(255,255,255,0.28) 140deg, rgba(56,189,248,0) 210deg, rgba(186,230,253,0.45) 300deg, rgba(56,189,248,0) 360deg)',
    'filter: blur(8px)',
    'will-change: transform, opacity',
  ].join(';');
  stage.appendChild(halo);

  // Specular metallic sheen sweep
  const sheen = document.createElement('div');
  sheen.style.cssText = [
    'position: absolute',
    'inset: -45%',
    'pointer-events: none',
    'background: linear-gradient(115deg, transparent 38%, rgba(186, 230, 253, 0.2) 49%, rgba(245, 224, 168, 0.14) 53%, transparent 62%)',
    'will-change: transform',
  ].join(';');
  stage.appendChild(sheen);

  // Optional custom status / progress overlay chip
  const overlayBadge = document.createElement('div');
  overlayBadge.style.cssText = [
    'position: absolute',
    'bottom: 14px',
    'left: 50%',
    'transform: translateX(-50%)',
    'padding: 5px 14px',
    'border-radius: 9999px',
    'background: rgba(8, 13, 24, 0.82)',
    'border: 1px solid rgba(125, 211, 252, 0.35)',
    'color: #e2e8f0',
    'font-family: system-ui, -apple-system, sans-serif',
    'font-size: 12px',
    'font-weight: 600',
    'letter-spacing: 0.02em',
    'white-space: nowrap',
    'display: none',
  ].join(';');
  stage.appendChild(overlayBadge);

  let currentText = String(options.text || '');
  let currentProgress =
    typeof options.progress === 'number' && Number.isFinite(options.progress)
      ? Math.max(0, Math.min(100, options.progress))
      : null;

  function updateOverlayBadge() {
    const hasCustomText = Boolean(currentText && currentText !== 'Connecting to the Arena');
    const hasProgress = currentProgress !== null;
    if (!hasCustomText && !hasProgress) {
      overlayBadge.style.display = 'none';
      return;
    }
    const label = currentText || 'Connecting to the Arena';
    overlayBadge.textContent = hasProgress
      ? `${label} · ${Math.round(currentProgress)}%`
      : label;
    overlayBadge.style.display = 'block';
  }
  updateOverlayBadge();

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
    pulseBoost = 1.0;
    playChime();
    options.onPulse?.();
  });

  root.appendChild(stage);
  container.appendChild(root);

  let phase = 0;
  let prev = performance.now();

  function animate(now) {
    if (disposed) return;
    const dt = Math.min((now - prev) / 1000, 0.05);
    prev = now;
    const modeRate = motionMode === 'warp' ? 2.15 : motionMode === 'pulse' ? 1.25 : 1.0;
    phase += dt * speed * modeRate;
    pulseBoost *= 0.91;

    const amp = intensity;
    let floatY = Math.sin(phase * 1.5) * 7 * amp;
    let rotX = Math.sin(phase * 1.05) * 3.0 * amp + pointerTiltY * 0.55;
    let rotY = Math.cos(phase * 0.9) * 4.5 * amp + pointerTiltX * 0.55;
    let scale = 1 + Math.sin(phase * 2.0) * 0.014 * amp + pulseBoost * 0.032;

    if (motionMode === 'pulse') {
      const beat = Math.pow(Math.max(0, Math.sin(phase * 2.4)), 3);
      floatY = Math.sin(phase * 1.8) * 4 * amp;
      scale = 1 + beat * 0.04 * amp + pulseBoost * 0.035;
    } else if (motionMode === 'warp') {
      floatY = Math.sin(phase * 2.2) * 8 * amp;
      rotY = Math.sin(phase * 1.3) * 8.5 * amp + pointerTiltX * 0.45;
      rotX = Math.cos(phase * 1.6) * 4.5 * amp + pointerTiltY * 0.45;
    } else if (motionMode === 'tilt') {
      floatY = Math.sin(phase * 1.2) * 3 * amp;
      rotX = pointerTiltY * 1.15 * amp + Math.sin(phase * 0.8) * 1.4;
      rotY = pointerTiltX * 1.2 * amp + Math.cos(phase * 0.7) * 1.6;
    }

    stage.style.transform = `translateY(${floatY.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;

    const haloRot = (phase * 58) % 360;
    const haloScale = 0.96 + Math.sin(phase * 2.5) * 0.05 * amp + pulseBoost * 0.12;
    halo.style.transform = `translate(-50%, -50%) rotate(${haloRot.toFixed(1)}deg) scale(${haloScale.toFixed(3)})`;
    halo.style.opacity = String(Math.min(0.95, 0.52 + Math.sin(phase * 2.2) * 0.18 + pulseBoost * 0.35));

    const sweep = ((phase * 0.32) % 2) - 1;
    sheen.style.transform = `translateX(${(sweep * 80).toFixed(1)}%)`;

    rafId = requestAnimationFrame(animate);
  }
  rafId = requestAnimationFrame(animate);

  return {
    setMotionMode: (mode) => {
      if (mode === 'gyro' || mode === 'pulse' || mode === 'warp' || mode === 'tilt') {
        motionMode = mode;
      }
    },
    setSpeed: (nextSpeed) => {
      speed = Math.max(0.2, Math.min(2.8, Number(nextSpeed) || 1.0));
    },
    setIntensity: (nextIntensity) => {
      intensity = Math.max(0.2, Math.min(2.2, Number(nextIntensity) || 1.0));
    },
    setText: (nextText) => {
      currentText = String(nextText || '');
      updateOverlayBadge();
    },
    setProgress: (nextProgress) => {
      if (nextProgress === null || nextProgress === undefined || nextProgress === '') {
        currentProgress = null;
      } else {
        const num = Number(nextProgress);
        currentProgress = Number.isFinite(num) ? Math.max(0, Math.min(100, num)) : null;
      }
      updateOverlayBadge();
    },
    pulse: () => {
      pulseBoost = 1.0;
      playChime();
      options.onPulse?.();
    },
    setAudioEnabled: (enabled) => {
      audioEnabled = Boolean(enabled);
    },
    setMasterVolume: (percent) => {
      volume = Math.max(0, Math.min(1, percent / 100));
    },
    destroy: () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (audioCtx) audioCtx.close().catch(() => {});
      if (root.parentElement === container) container.removeChild(root);
    },
  };
}
