/**
 * Zero-dependency 2.5D Living Image Widget for SGSS SONGS.
 * Uses assets/sgss-songs-badge.jfif with continuous breathing float motion,
 * specular light sweep, cursor-reactive 3D perspective tilt, and click chord feedback.
 */
export function createSgssSongsImageWidget(container, userOptions = {}) {
  if (!container) {
    throw new Error('createSgssSongsImageWidget requires a valid DOM container element.');
  }

  const options = {
    imageSrc: './assets/sgss-songs-badge.jfif',
    enableSoundFeedback: true,
    masterVolume: 70,
    speed: 1.0,
    onClick: null,
    ...userOptions,
  };

  let audioCtx = null;
  let volume = Math.max(0, Math.min(1, options.masterVolume / 100));
  let speed = options.speed;
  let pointerTiltX = 0;
  let pointerTiltY = 0;
  let clickBounce = 0;
  let noteStep = 0;
  let disposed = false;
  let rafId = 0;

  function playChord() {
    if (!options.enableSoundFeedback || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const scale = [261.63, 329.63, 392.0, 440.0, 523.25];
      const base = scale[noteStep % scale.length];
      noteStep += 1;

      [base, base * 1.5].forEach((freq, i) => {
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime((i === 0 ? 0.14 : 0.07) * volume, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.36);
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
    'perspective: 1100px',
    'user-select: none',
  ].join(';');

  const stage = document.createElement('div');
  stage.style.cssText = [
    'position: relative',
    'width: min(100%, 640px)',
    'aspect-ratio: 16 / 9',
    'border-radius: 18px',
    'overflow: hidden',
    'cursor: pointer',
    'box-shadow: 0 24px 60px rgba(15, 23, 42, 0.24)',
    'transform-style: preserve-3d',
    'will-change: transform',
  ].join(';');

  const img = document.createElement('img');
  img.src = options.imageSrc;
  img.alt = 'SGSS SONGS 3D Emblem';
  img.draggable = false;
  img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
  stage.appendChild(img);

  // Living specular sheen sweep across the metallic letters
  const sheen = document.createElement('div');
  sheen.style.cssText = [
    'position: absolute',
    'inset: -40%',
    'pointer-events: none',
    'background: linear-gradient(115deg, transparent 40%, rgba(125, 211, 252, 0.22) 50%, transparent 60%)',
    'will-change: transform',
  ].join(';');
  stage.appendChild(sheen);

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
    clickBounce = 1.0;
    playChord();
    options.onClick?.();
  });

  root.appendChild(stage);
  container.appendChild(root);

  const start = performance.now();
  function animate(now) {
    if (disposed) return;
    const t = ((now - start) / 1000) * speed;
    clickBounce *= 0.88;

    const floatY = Math.sin(t * 1.8) * 6;
    const swayX = Math.sin(t * 1.1) * 3.2;
    const swayY = Math.cos(t * 0.9) * 4.5;
    const scale = 1 + Math.sin(t * 2.4) * 0.012 - clickBounce * 0.035;

    stage.style.transform = `translateY(${floatY.toFixed(2)}px) rotateX(${(swayX + pointerTiltY).toFixed(2)}deg) rotateY(${(swayY + pointerTiltX).toFixed(2)}deg) scale(${scale.toFixed(4)})`;

    const sweep = ((t * 0.35) % 2) - 1;
    sheen.style.transform = `translateX(${(sweep * 75).toFixed(1)}%)`;

    rafId = requestAnimationFrame(animate);
  }
  rafId = requestAnimationFrame(animate);

  return {
    pulse: () => {
      clickBounce = 1.0;
      playChord();
    },
    setSpeed: (nextSpeed) => {
      speed = Math.max(0.2, Math.min(2.5, Number(nextSpeed) || 1));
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
