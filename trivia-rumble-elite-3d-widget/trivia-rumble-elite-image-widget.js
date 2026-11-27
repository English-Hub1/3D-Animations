/**
 * Zero-dependency 2.5D Living Image Widget for TRIVIA RUMBLE ELITE.
 * Uses assets/trivia-rumble-elite-badge.jfif with continuous living motion
 * ('blaze' | 'rumble' | 'wave' | 'pulse' | 'tilt'), real-time rising golden
 * embers & blue flame sparks on an overlaid canvas, sweeping metallic sheen,
 * cursor-reactive 3D parallax, and click sound feedback.
 */
export function createTriviaRumbleEliteImageWidget(container, userOptions = {}) {
  if (!container) {
    throw new Error(
      'createTriviaRumbleEliteImageWidget requires a valid DOM container element.',
    );
  }

  const options = {
    imageSrc: './assets/trivia-rumble-elite-badge.jfif',
    motionMode: 'blaze', // 'blaze' | 'rumble' | 'wave' | 'pulse' | 'tilt'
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
  let speed = Math.max(0.25, Math.min(2.5, Number(options.speed) || 1.0));
  let intensity = Math.max(0.25, Math.min(2.2, Number(options.intensity) || 1.0));
  let audioEnabled = Boolean(options.enableSoundFeedback);
  let pointerTiltX = 0;
  let pointerTiltY = 0;
  let clickBounce = 0;
  let disposed = false;
  let rafId = 0;

  function playFlareSound() {
    if (!audioEnabled || typeof window === 'undefined' || volume <= 0.001) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const bass = audioCtx.createOscillator();
      const bassGain = audioCtx.createGain();
      bass.type = 'sine';
      bass.frequency.setValueAtTime(105, now);
      bass.frequency.exponentialRampToValueAtTime(52, now + 0.34);
      bassGain.gain.setValueAtTime(0.0001, now);
      bassGain.gain.exponentialRampToValueAtTime(0.15 * volume, now + 0.02);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
      bass.connect(bassGain);
      bassGain.connect(audioCtx.destination);
      bass.start(now);
      bass.stop(now + 0.38);

      [329.63, 440, 659.25].forEach((freq, i) => {
        const t = now + i * 0.04;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.09 * volume, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + 0.34);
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
    'perspective: 1150px',
    'user-select: none',
  ].join(';');

  const stage = document.createElement('div');
  stage.style.cssText = [
    'position: relative',
    'width: min(100%, 760px)',
    'aspect-ratio: 16 / 9',
    'border-radius: 18px',
    'overflow: hidden',
    'cursor: pointer',
    'border: 1px solid rgba(129, 140, 248, 0.35)',
    'box-shadow: 0 24px 64px rgba(15, 23, 42, 0.72), 0 0 42px rgba(99, 102, 241, 0.28)',
    'transform-style: preserve-3d',
    'will-change: transform, box-shadow',
  ].join(';');

  const img = document.createElement('img');
  img.src = options.imageSrc;
  img.alt = 'TRIVIA RUMBLE ELITE 3D Emblem';
  img.draggable = false;
  img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
  stage.appendChild(img);

  // Live flame & golden ember particles canvas overlay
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

  const embers = Array.from({ length: 42 }, (_, i) => ({
    x: Math.random() * 640,
    y: 40 + Math.random() * 320,
    vx: (Math.random() - 0.5) * 26,
    vy: -(24 + Math.random() * 48),
    r: 1.1 + Math.random() * 2.4,
    phase: Math.random() * Math.PI * 2,
    isGold: i % 3 !== 0,
  }));

  // Metallic gold + electric blue specular sheen sweep
  const sheen = document.createElement('div');
  sheen.style.cssText = [
    'position: absolute',
    'inset: -45%',
    'pointer-events: none',
    'background: linear-gradient(115deg, transparent 38%, rgba(251, 191, 36, 0.16) 46%, rgba(165, 180, 252, 0.24) 51%, transparent 60%)',
    'will-change: transform',
  ].join(';');
  stage.appendChild(sheen);

  // Breathing inner flame aura
  const auraOverlay = document.createElement('div');
  auraOverlay.style.cssText = [
    'position: absolute',
    'inset: 0',
    'pointer-events: none',
    'border-radius: 18px',
    'box-shadow: inset 0 0 42px rgba(99, 102, 241, 0.34)',
    'will-change: opacity',
  ].join(';');
  stage.appendChild(auraOverlay);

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
    playFlareSound();
    options.onClick?.();
  });

  root.appendChild(stage);
  container.appendChild(root);

  let phase = 0;
  let prev = performance.now();

  function renderEmbers(dt, amp) {
    if (!fxCtx) return;
    const w = fxCanvas.width;
    const h = fxCanvas.height;
    fxCtx.clearRect(0, 0, w, h);

    // Subtle rising electric-blue flame glow band across the middle
    const bandPulse = 0.22 + Math.sin(phase * 4.2) * 0.08 + clickBounce * 0.28;
    const grad = fxCtx.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, w * 0.45);
    grad.addColorStop(0, `rgba(129, 140, 248, ${(bandPulse * 0.65).toFixed(3)})`);
    grad.addColorStop(0.55, `rgba(56, 189, 248, ${(bandPulse * 0.25).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    fxCtx.fillStyle = grad;
    fxCtx.fillRect(0, 0, w, h);

    for (let i = 0; i < embers.length; i++) {
      const p = embers[i];
      p.x += (p.vx + Math.sin(phase * 2.8 + p.phase) * 18 * amp) * dt * speed;
      p.y += p.vy * dt * speed * (0.85 + clickBounce * 0.9);
      if (p.y < -12) {
        p.y = h + 10;
        p.x = 30 + Math.random() * (w - 60);
      }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;

      const alpha = 0.4 + Math.sin(phase * 6.5 + p.phase) * 0.35 + clickBounce * 0.3;
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.r * (1 + clickBounce * 0.45), 0, Math.PI * 2);
      fxCtx.fillStyle = p.isGold
        ? `rgba(251, 191, 36, ${Math.max(0.08, Math.min(1, alpha)).toFixed(2)})`
        : `rgba(165, 243, 252, ${Math.max(0.08, Math.min(1, alpha)).toFixed(2)})`;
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
    let tx = 0;
    let floatY = Math.sin(phase * 1.8) * 6 * amp;
    let rotX = Math.sin(phase * 1.2) * 2.8 * amp + pointerTiltY * 0.6;
    let rotY = Math.cos(phase * 0.95) * 4.5 * amp + pointerTiltX * 0.6;
    let rotZ = 0;
    let scale = 1 + Math.sin(phase * 2.2) * 0.015 * amp + clickBounce * 0.04;

    if (motionMode === 'rumble') {
      const gate = Math.pow(Math.abs(Math.sin(phase * 2.1)), 1.5);
      tx = Math.sin(phase * 28) * 4.5 * gate * amp;
      floatY = Math.cos(phase * 33) * 3.5 * gate * amp;
      rotZ = Math.sin(phase * 24) * 1.1 * gate * amp;
      auraOverlay.style.opacity = String(0.65 + gate * 0.35);
    } else if (motionMode === 'wave') {
      floatY = Math.sin(phase * 2.0) * 9 * amp;
      rotY = Math.sin(phase * 1.1) * 8.5 * amp + pointerTiltX * 0.5;
      rotZ = Math.cos(phase * 1.4) * 1.8 * amp;
      auraOverlay.style.opacity = String(0.6 + Math.sin(phase * 2.6) * 0.25);
    } else if (motionMode === 'pulse') {
      const beat = Math.pow(Math.max(0, Math.sin(phase * 3.4)), 4);
      floatY = Math.sin(phase * 2.0) * 4 * amp;
      scale = 1 + beat * 0.048 * amp + clickBounce * 0.045;
      auraOverlay.style.opacity = String(0.5 + beat * 0.5);
    } else if (motionMode === 'tilt') {
      floatY = Math.sin(phase * 1.4) * 3 * amp;
      rotX = pointerTiltY * 1.25 * amp + Math.sin(phase * 0.8) * 1.5;
      rotY = pointerTiltX * 1.25 * amp + Math.cos(phase * 0.7) * 1.8;
      auraOverlay.style.opacity = '0.78';
    } else {
      // 'blaze'
      auraOverlay.style.opacity = String(0.58 + Math.sin(phase * 3.8) * 0.28 + clickBounce * 0.2);
    }

    stage.style.transform = `translate(${tx.toFixed(2)}px, ${floatY.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`;

    const sweep = ((phase * 0.34) % 2) - 1;
    sheen.style.transform = `translateX(${(sweep * 82).toFixed(1)}%)`;

    renderEmbers(dt, amp);

    rafId = requestAnimationFrame(animate);
  }
  rafId = requestAnimationFrame(animate);

  return {
    pulse: () => {
      clickBounce = 1.0;
      playFlareSound();
    },
    setMotionMode: (mode) => {
      if (
        mode === 'blaze' ||
        mode === 'rumble' ||
        mode === 'wave' ||
        mode === 'pulse' ||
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
      if (audioCtx) audioCtx.close().catch(() => {});
      if (root.parentElement === container) container.removeChild(root);
    },
  };
}
