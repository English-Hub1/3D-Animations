/**
 * Zero-dependency 2.5D Living Image Widget for Question 94054.
 * Uses assets/question-number-badge.jfif with continuous living 3D motion
 * ('nebula' | 'pulse' | 'wave' | 'orbit' | 'tilt'), real-time drifting cyan
 * & golden cosmic stardust sparks, sweeping metallic sheen, cursor-reactive
 * 3D parallax, and click sound feedback.
 */
export function createQuestionNumberImageWidget(container, userOptions = {}) {
  if (!container) {
    throw new Error(
      'createQuestionNumberImageWidget requires a valid DOM container element.',
    );
  }

  const options = {
    imageSrc: './assets/question-number-badge.jfif',
    motionMode: 'nebula', // 'nebula' | 'pulse' | 'wave' | 'orbit' | 'tilt'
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

  function playSurgeSound() {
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
      bass.frequency.setValueAtTime(130.81, now);
      bass.frequency.exponentialRampToValueAtTime(82.41, now + 0.28);
      bassGain.gain.setValueAtTime(0.0001, now);
      bassGain.gain.exponentialRampToValueAtTime(0.13 * volume, now + 0.015);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.30);
      bass.connect(bassGain);
      bassGain.connect(audioCtx.destination);
      bass.start(now);
      bass.stop(now + 0.32);

      [392.0, 523.25, 659.25].forEach((freq, i) => {
        const t = now + i * 0.035;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.085 * volume, t + 0.02);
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
    'border: 1px solid rgba(56, 189, 248, 0.36)',
    'box-shadow: 0 24px 64px rgba(15, 23, 42, 0.76), 0 0 42px rgba(56, 189, 248, 0.25)',
    'transform-style: preserve-3d',
    'will-change: transform, box-shadow',
  ].join(';');

  const img = document.createElement('img');
  img.src = options.imageSrc;
  img.alt = 'Question 94054 3D Emblem';
  img.draggable = false;
  img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
  stage.appendChild(img);

  // Live cyan & gold bokeh stardust canvas overlay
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

  const sparks = Array.from({ length: 40 }, (_, i) => ({
    x: Math.random() * 640,
    y: Math.random() * 360,
    vx: (Math.random() - 0.5) * 20,
    vy: -(10 + Math.random() * 24),
    r: 1.0 + Math.random() * 2.2,
    phase: Math.random() * Math.PI * 2,
    isCyan: i % 2 === 0,
  }));

  // Metallic champagne + electric-cyan specular sheen sweep
  const sheen = document.createElement('div');
  sheen.style.cssText = [
    'position: absolute',
    'inset: -45%',
    'pointer-events: none',
    'background: linear-gradient(115deg, transparent 38%, rgba(56, 189, 248, 0.16) 46%, rgba(251, 191, 36, 0.16) 51%, transparent 60%)',
    'will-change: transform',
  ].join(';');
  stage.appendChild(sheen);

  const auraOverlay = document.createElement('div');
  auraOverlay.style.cssText = [
    'position: absolute',
    'inset: 0',
    'pointer-events: none',
    'border-radius: 18px',
    'box-shadow: inset 0 0 40px rgba(56, 189, 248, 0.34)',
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
    playSurgeSound();
    options.onClick?.();
  });

  root.appendChild(stage);
  container.appendChild(root);

  let phase = 0;
  let prev = performance.now();

  function renderSparks(dt, amp) {
    if (!fxCtx) return;
    const w = fxCanvas.width;
    const h = fxCanvas.height;
    fxCtx.clearRect(0, 0, w, h);

    const bandPulse = 0.18 + Math.sin(phase * 3.4) * 0.08 + clickBounce * 0.3;
    const grad = fxCtx.createRadialGradient(w * 0.5, h * 0.5, 24, w * 0.5, h * 0.5, w * 0.45);
    grad.addColorStop(0, `rgba(56, 189, 248, ${(bandPulse * 0.6).toFixed(3)})`);
    grad.addColorStop(0.55, `rgba(99, 102, 241, ${(bandPulse * 0.22).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    fxCtx.fillStyle = grad;
    fxCtx.fillRect(0, 0, w, h);

    for (let i = 0; i < sparks.length; i++) {
      const p = sparks[i];
      p.x += (p.vx + Math.sin(phase * 2.2 + p.phase) * 15 * amp) * dt * speed;
      p.y += p.vy * dt * speed * (0.75 + clickBounce * 0.9);
      if (p.y < -12) {
        p.y = h + 10;
        p.x = 24 + Math.random() * (w - 48);
      }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;

      const alpha = 0.38 + Math.sin(phase * 5.2 + p.phase) * 0.34 + clickBounce * 0.32;
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.r * (1 + clickBounce * 0.4), 0, Math.PI * 2);
      fxCtx.fillStyle = p.isCyan
        ? `rgba(103, 232, 249, ${Math.max(0.08, Math.min(1, alpha)).toFixed(2)})`
        : `rgba(251, 191, 36, ${Math.max(0.08, Math.min(1, alpha)).toFixed(2)})`;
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
    let floatY = Math.sin(phase * 1.6) * 6 * amp;
    let rotX = Math.sin(phase * 1.1) * 2.8 * amp + pointerTiltY * 0.6;
    let rotY = Math.cos(phase * 0.9) * 4.5 * amp + pointerTiltX * 0.6;
    let rotZ = 0;
    let scale = 1 + Math.sin(phase * 2.0) * 0.015 * amp + clickBounce * 0.04;

    if (motionMode === 'pulse') {
      const beat = Math.pow(Math.max(0, Math.sin(phase * 3.2)), 4);
      floatY = Math.sin(phase * 1.8) * 4 * amp;
      scale = 1 + beat * 0.045 * amp + clickBounce * 0.045;
      auraOverlay.style.opacity = String(0.5 + beat * 0.5);
    } else if (motionMode === 'wave') {
      floatY = Math.sin(phase * 2.0) * 9 * amp;
      rotY = Math.sin(phase * 1.1) * 8.5 * amp + pointerTiltX * 0.5;
      rotZ = Math.cos(phase * 1.4) * 1.8 * amp;
      auraOverlay.style.opacity = String(0.55 + Math.sin(phase * 2.6) * 0.25);
    } else if (motionMode === 'orbit') {
      floatY = Math.sin(phase * 1.5) * 6 * amp;
      rotY = Math.sin(phase * 1.0) * 11 * amp + pointerTiltX * 0.4;
      rotX = Math.cos(phase * 1.3) * 4.5 * amp + pointerTiltY * 0.4;
      auraOverlay.style.opacity = '0.72';
    } else if (motionMode === 'tilt') {
      floatY = Math.sin(phase * 1.3) * 3 * amp;
      rotX = pointerTiltY * 1.25 * amp + Math.sin(phase * 0.8) * 1.5;
      rotY = pointerTiltX * 1.25 * amp + Math.cos(phase * 0.7) * 1.8;
      auraOverlay.style.opacity = '0.78';
    } else {
      auraOverlay.style.opacity = String(0.55 + Math.sin(phase * 3.2) * 0.25 + clickBounce * 0.2);
    }

    stage.style.transform = `translate(${tx.toFixed(2)}px, ${floatY.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`;

    const sweep = ((phase * 0.32) % 2) - 1;
    sheen.style.transform = `translateX(${(sweep * 82).toFixed(1)}%)`;

    renderSparks(dt, amp);

    rafId = requestAnimationFrame(animate);
  }
  rafId = requestAnimationFrame(animate);

  return {
    pulse: () => {
      clickBounce = 1.0;
      playSurgeSound();
    },
    setMotionMode: (mode) => {
      if (
        mode === 'nebula' ||
        mode === 'pulse' ||
        mode === 'wave' ||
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
      if (audioCtx) audioCtx.close().catch(() => {});
      if (root.parentElement === container) container.removeChild(root);
    },
  };
}
