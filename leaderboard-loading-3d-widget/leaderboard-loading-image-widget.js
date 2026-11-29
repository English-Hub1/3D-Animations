/**
 * Zero-dependency 2.5D Living Image Widget for the 3D Leaderboard Loading display.
 * Uses assets/leaderboard-loading-badge.jfif with continuous living 3D motion
 * ('stream' | 'scan' | 'pulse' | 'orbit' | 'tilt'), sweeping holographic loading
 * scanline, rising cyan/amber cyber sparks, loading status pill, cursor parallax
 * tilt, and click audio feedback.
 */
export function createLeaderboardLoadingImageWidget(container, userOptions = {}) {
  if (!container) {
    throw new Error(
      'createLeaderboardLoadingImageWidget requires a valid DOM container element.',
    );
  }

  const options = {
    imageSrc: './assets/leaderboard-loading-badge.jfif',
    loadingText: '',
    progress: null,
    motionMode: 'stream', // 'stream' | 'scan' | 'pulse' | 'orbit' | 'tilt'
    speed: 1.0,
    intensity: 1.0,
    enableSoundFeedback: true,
    masterVolume: 70,
    onClick: null,
    ...userOptions,
  };

  let audioCtx = null;
  let volume = Math.max(0, Math.min(1, options.masterVolume / 100));
  let motionMode = options.motionMode;
  let loadingText = options.loadingText;
  let progress = options.progress;
  let speed = Math.max(0.25, Math.min(2.5, Number(options.speed) || 1.0));
  let intensity = Math.max(0.25, Math.min(2.2, Number(options.intensity) || 1.0));
  let audioEnabled = Boolean(options.enableSoundFeedback);
  let pointerTiltX = 0;
  let pointerTiltY = 0;
  let clickBounce = 0;
  let disposed = false;
  let rafId = 0;

  function playSyncSound() {
    if (!audioEnabled || typeof window === 'undefined' || volume <= 0.001) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      [392.0, 523.25, 659.25].forEach((freq, i) => {
        const t = now + i * 0.04;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = i === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.085 * volume, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      });
    } catch {
      // Ignore audio errors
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
    'overflow: hidden',
    'perspective: 1150px',
    'user-select: none',
    'touch-action: manipulation',
  ].join(';');

  const stage = document.createElement('div');
  stage.style.cssText = [
    'position: relative',
    'width: 100%',
    'max-width: 100%',
    'max-height: 100%',
    'aspect-ratio: 16 / 9',
    'border-radius: 18px',
    'overflow: hidden',
    'cursor: pointer',
    'border: 1px solid rgba(56, 189, 248, 0.42)',
    'box-shadow: 0 24px 64px rgba(15, 23, 42, 0.78), 0 0 44px rgba(56, 189, 248, 0.25)',
    'transform-style: preserve-3d',
    'will-change: transform, box-shadow',
  ].join(';');

  const img = document.createElement('img');
  img.src = options.imageSrc;
  img.alt = '3D Leaderboard Loading Emblem';
  img.draggable = false;
  img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
  stage.appendChild(img);

  // Live holographic loading scanline + rising sparks canvas overlay
  const fxCanvas = document.createElement('canvas');
  fxCanvas.width = 640;
  fxCanvas.height = 360;
  fxCanvas.style.cssText = [
    'position: absolute',
    'inset: 0',
    'width: 100%',
    'height: 100%',
    'pointer-events: none',
    'mix-blend-mode: screen',
  ].join(';');
  stage.appendChild(fxCanvas);
  const fxCtx = fxCanvas.getContext('2d');

  const sparks = Array.from({ length: 42 }, (_, i) => ({
    x: Math.random() * 640,
    y: Math.random() * 360,
    vx: (Math.random() - 0.5) * 18,
    vy: -(12 + Math.random() * 24),
    r: 1.0 + Math.random() * 2.1,
    phase: Math.random() * Math.PI * 2,
    kind: i % 3,
  }));

  const sheen = document.createElement('div');
  sheen.style.cssText = [
    'position: absolute',
    'inset: -45%',
    'pointer-events: none',
    'background: linear-gradient(115deg, transparent 38%, rgba(56, 189, 248, 0.16) 46%, rgba(168, 85, 247, 0.16) 51%, transparent 60%)',
    'will-change: transform',
  ].join(';');
  stage.appendChild(sheen);

  // Clean bottom loading bar & status pill
  const loaderBarWrap = document.createElement('div');
  loaderBarWrap.style.cssText = [
    'position: absolute',
    'left: 14px',
    'right: 14px',
    'bottom: 12px',
    'display: flex',
    'flex-direction: column',
    'gap: 6px',
    'pointer-events: none',
  ].join(';');

  const loaderLabel = document.createElement('div');
  loaderLabel.style.cssText = [
    'align-self: flex-start',
    'padding: 4px 10px',
    'border-radius: 8px',
    'background: rgba(9, 15, 29, 0.85)',
    'border: 1px solid rgba(103, 232, 249, 0.38)',
    'color: #bae6fd',
    'font: 600 12px/1.2 system-ui, -apple-system, sans-serif',
    'letter-spacing: 0.02em',
    loadingText ? 'display: block' : 'display: none',
  ].join(';');
  loaderLabel.textContent = loadingText;

  const track = document.createElement('div');
  track.style.cssText = [
    'width: 100%',
    'height: 5px',
    'border-radius: 999px',
    'background: rgba(15, 23, 42, 0.82)',
    'overflow: hidden',
  ].join(';');

  const fill = document.createElement('div');
  fill.style.cssText = [
    'height: 100%',
    'width: 42%',
    'border-radius: 999px',
    'background: linear-gradient(90deg, #38bdf8, #a855f7, #fde047)',
    'will-change: transform, width',
  ].join(';');
  track.appendChild(fill);
  loaderBarWrap.appendChild(loaderLabel);
  loaderBarWrap.appendChild(track);
  stage.appendChild(loaderBarWrap);

  stage.addEventListener('pointermove', (e) => {
    const rect = stage.getBoundingClientRect();
    pointerTiltX = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    pointerTiltY = -((e.clientY - rect.top) / rect.height - 0.5) * 12;
  });

  stage.addEventListener('pointerleave', () => {
    pointerTiltX = 0;
    pointerTiltY = 0;
  });

  stage.addEventListener('click', () => {
    clickBounce = 1.0;
    playSyncSound();
    options.onClick?.();
  });

  root.appendChild(stage);
  container.appendChild(root);

  const fitStage = () => {
    const cw = root.clientWidth || container.clientWidth || 640;
    const ch = root.clientHeight || container.clientHeight || 360;
    const pad = cw < 480 ? 12 : 24;
    const availW = Math.max(120, cw - pad);
    const availH = Math.max(80, ch - pad);
    const targetAspect = 16 / 9;
    let fitW = availW;
    let fitH = fitW / targetAspect;
    if (fitH > availH) {
      fitH = availH;
      fitW = fitH * targetAspect;
    }
    stage.style.width = `${Math.round(fitW)}px`;
    stage.style.height = `${Math.round(fitH)}px`;
  };
  fitStage();
  const resizeObserver = new ResizeObserver(fitStage);
  resizeObserver.observe(root);

  let phase = 0;
  let prev = performance.now();

  function renderFx(dt, amp) {
    if (!fxCtx) return;
    const w = fxCanvas.width;
    const h = fxCanvas.height;
    fxCtx.clearRect(0, 0, w, h);

    // Sweeping vertical holographic loading scan beam
    const scanY = ((phase * 0.44) % 1) * h;
    const scanGrad = fxCtx.createLinearGradient(0, scanY - 36, 0, scanY + 36);
    scanGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
    scanGrad.addColorStop(0.5, `rgba(103, 232, 249, ${(0.24 + clickBounce * 0.25).toFixed(2)})`);
    scanGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    fxCtx.fillStyle = scanGrad;
    fxCtx.fillRect(0, scanY - 36, w, 72);

    for (let i = 0; i < sparks.length; i++) {
      const p = sparks[i];
      p.x += (p.vx + Math.sin(phase * 2.2 + p.phase) * 14 * amp) * dt * speed;
      p.y += p.vy * dt * speed * (0.75 + clickBounce * 0.9);
      if (p.y < -12) {
        p.y = h + 10;
        p.x = 24 + Math.random() * (w - 48);
      }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;

      const alpha = 0.36 + Math.sin(phase * 5.0 + p.phase) * 0.32 + clickBounce * 0.3;
      const aStr = Math.max(0.08, Math.min(1, alpha)).toFixed(2);
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.r * (1 + clickBounce * 0.4), 0, Math.PI * 2);
      fxCtx.fillStyle =
        p.kind === 0
          ? `rgba(103, 232, 249, ${aStr})`
          : p.kind === 1
            ? `rgba(251, 191, 36, ${aStr})`
            : `rgba(192, 132, 252, ${aStr})`;
      fxCtx.fill();
    }
  }

  function animate(now) {
    if (disposed) return;
    const dt = Math.min((now - prev) / 1000, 0.05);
    prev = now;
    phase += dt * speed;
    clickBounce *= 0.88;

    const amp = intensity;
    let floatY = Math.sin(phase * 1.5) * 6 * amp;
    let rotX = Math.sin(phase * 1.1) * 2.8 * amp + pointerTiltY * 0.6;
    let rotY = Math.cos(phase * 0.9) * 4.5 * amp + pointerTiltX * 0.6;
    let rotZ = 0;
    let scale = 1 + Math.sin(phase * 2.0) * 0.015 * amp + clickBounce * 0.04;

    if (motionMode === 'pulse') {
      const beat = Math.pow(Math.max(0, Math.sin(phase * 3.2)), 4);
      floatY = Math.sin(phase * 1.8) * 4 * amp;
      scale = 1 + beat * 0.045 * amp + clickBounce * 0.045;
    } else if (motionMode === 'scan') {
      floatY = Math.sin(phase * 1.9) * 7 * amp;
      rotY = Math.sin(phase * 1.2) * 7.5 * amp + pointerTiltX * 0.5;
    } else if (motionMode === 'orbit') {
      floatY = Math.sin(phase * 1.5) * 6 * amp;
      rotY = Math.sin(phase * 1.0) * 11 * amp + pointerTiltX * 0.4;
      rotX = Math.cos(phase * 1.3) * 4.5 * amp + pointerTiltY * 0.4;
    } else if (motionMode === 'tilt') {
      floatY = Math.sin(phase * 1.3) * 3 * amp;
      rotX = pointerTiltY * 1.25 * amp + Math.sin(phase * 0.8) * 1.5;
      rotY = pointerTiltX * 1.25 * amp + Math.cos(phase * 0.7) * 1.8;
    }

    stage.style.transform = `translateY(${floatY.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`;

    const sweep = ((phase * 0.32) % 2) - 1;
    sheen.style.transform = `translateX(${(sweep * 82).toFixed(1)}%)`;

    if (typeof progress === 'number') {
      fill.style.width = `${Math.max(0, Math.min(100, progress))}%`;
      fill.style.transform = 'translateX(0)';
    } else {
      const barPct = ((phase * 0.65) % 1.4) - 0.4;
      fill.style.width = '40%';
      fill.style.transform = `translateX(${(barPct * 240).toFixed(1)}%)`;
    }

    renderFx(dt, amp);
    rafId = requestAnimationFrame(animate);
  }
  rafId = requestAnimationFrame(animate);

  return {
    pulse: () => {
      clickBounce = 1.0;
      playSyncSound();
    },
    setLoadingText: (text) => {
      loadingText = String(text ?? '');
      loaderLabel.textContent = loadingText;
      loaderLabel.style.display = loadingText ? 'block' : 'none';
    },
    setProgress: (pct) => {
      progress = pct === null || pct === undefined ? null : Math.max(0, Math.min(100, Number(pct)));
    },
    setMotionMode: (mode) => {
      if (
        mode === 'stream' ||
        mode === 'scan' ||
        mode === 'pulse' ||
        mode === 'orbit' ||
        mode === 'tilt'
      ) {
        motionMode = mode;
      }
    },
    setSpeed: (nextSpeed) => {
      speed = Math.max(0.25, Math.min(2.5, Number(nextSpeed) || 1.0));
    },
    setIntensity: (nextIntensity) => {
      intensity = Math.max(0.25, Math.min(2.2, Number(nextIntensity) || 1.0));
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
      resizeObserver.disconnect();
      if (audioCtx) audioCtx.close().catch(() => {});
      if (root.parentElement === container) container.removeChild(root);
    },
  };
}
