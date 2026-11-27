/**
 * Zero-dependency 2.5D Interactive Image Volume Widget.
 * Uses the rendered 3D volume badge image (assets/volume-badge.jfif) with
 * perspective pointer tilt, clickable hotspot zones (+ / - / arc presets),
 * mouse-wheel control, and percentage readout.
 */
export function createImageVolumeWidget(container, userOptions = {}) {
  if (!container) {
    throw new Error('createImageVolumeWidget requires a valid DOM container element.');
  }

  const options = {
    imageSrc: './assets/volume-badge.jfif',
    initialVolume: 70,
    step: 10,
    enableSoundFeedback: true,
    onChange: null,
    ...userOptions,
  };

  let volume = Math.max(0, Math.min(100, Math.round(options.initialVolume)));
  let audioCtx = null;

  function playClickChime(pct) {
    if (!options.enableSoundFeedback || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const norm = pct / 100;

      osc.type = pct === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(pct === 0 ? 180 : 320 + norm * 360, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.02 + norm * 0.14, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    } catch {
      // Ignore audio errors when autoplay is restricted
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
    'box-shadow: 0 24px 60px rgba(15, 23, 42, 0.22)',
    'transition: transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
    'transform-style: preserve-3d',
  ].join(';');

  const img = document.createElement('img');
  img.src = options.imageSrc;
  img.alt = 'Interactive 3D Volume Control Badge';
  img.draggable = false;
  img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
  stage.appendChild(img);

  // Percentage indicator badge in bottom-right corner
  const readout = document.createElement('div');
  readout.style.cssText = [
    'position: absolute',
    'bottom: 14px',
    'right: 16px',
    'padding: 6px 12px',
    'border-radius: 10px',
    'background: rgba(15, 23, 42, 0.85)',
    'color: #e0f2fe',
    'font: 600 14px/1.2 ui-monospace, SFMono-Regular, monospace',
    'font-variant-numeric: tabular-nums',
    'pointer-events: none',
    'border: 1px solid rgba(56, 189, 248, 0.35)',
  ].join(';');
  stage.appendChild(readout);

  // Visual click ripple feedback
  const pulse = document.createElement('div');
  pulse.style.cssText = [
    'position: absolute',
    'inset: 0',
    'pointer-events: none',
    'background: radial-gradient(circle at 55% 45%, rgba(56, 189, 248, 0.24), transparent 55%)',
    'opacity: 0',
    'transition: opacity 220ms ease-out',
  ].join(';');
  stage.appendChild(pulse);

  // Hotspot overlay covering the 3D badge regions
  function makeHotspot(title, rectStyle, onClick) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.title = title;
    btn.setAttribute('aria-label', title);
    btn.style.cssText = [
      'position: absolute',
      'background: transparent',
      'border: none',
      'cursor: pointer',
      'outline: none',
      rectStyle,
    ].join(';');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      stage.style.transform = 'scale(0.975)';
      pulse.style.opacity = '1';
      setTimeout(() => {
        stage.style.transform = '';
        pulse.style.opacity = '0';
      }, 150);
      onClick();
    });
    return btn;
  }

  function updateVolume(next, source) {
    volume = Math.max(0, Math.min(100, Math.round(next)));
    readout.textContent = volume === 0 ? 'Muted · 0%' : `Volume · ${volume}%`;
    img.style.filter = `brightness(${0.78 + (volume / 100) * 0.26}) saturate(${0.75 + (volume / 100) * 0.35})`;
    playClickChime(volume);
    options.onChange?.(volume, { muted: volume === 0, source });
  }

  // Main speaker cone (+10%)
  stage.appendChild(
    makeHotspot('Increase volume (+10%)', 'left:34%;top:22%;width:18%;height:42%;', () =>
      updateVolume(volume + options.step, 'image-main-speaker'),
    ),
  );

  // Wave arcs (35% / 70% / 100%)
  stage.appendChild(
    makeHotspot('Set volume to 35%', 'left:48%;top:28%;width:7%;height:30%;', () =>
      updateVolume(volume === 35 ? 0 : 35, 'image-arc-1'),
    ),
  );
  stage.appendChild(
    makeHotspot('Set volume to 70%', 'left:54%;top:22%;width:7%;height:38%;', () =>
      updateVolume(volume === 70 ? 35 : 70, 'image-arc-2'),
    ),
  );
  stage.appendChild(
    makeHotspot('Set volume to 100%', 'left:60%;top:16%;width:9%;height:48%;', () =>
      updateVolume(volume === 100 ? 70 : 100, 'image-arc-3'),
    ),
  );

  // Small bottom speaker (-10%)
  stage.appendChild(
    makeHotspot('Decrease volume (-10%)', 'left:45%;top:55%;width:12%;height:20%;', () =>
      updateVolume(volume - options.step, 'image-mini-speaker'),
    ),
  );

  // General click fallback: left half decreases, right half increases
  stage.addEventListener('click', (e) => {
    const rect = stage.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    updateVolume(relX < 0.48 ? volume - options.step : volume + options.step, 'image-surface');
  });

  stage.addEventListener('pointermove', (e) => {
    const rect = stage.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    stage.style.transform = `rotateY(${nx * 10}deg) rotateX(${-ny * 8}deg)`;
  });

  stage.addEventListener('pointerleave', () => {
    stage.style.transform = '';
  });

  stage.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      updateVolume(volume + (e.deltaY < 0 ? 5 : -5), 'image-wheel');
    },
    { passive: false },
  );

  root.appendChild(stage);
  container.appendChild(root);
  updateVolume(volume, 'init');

  return {
    getVolume: () => volume,
    setVolume: (next) => updateVolume(next, 'external'),
    destroy: () => {
      if (audioCtx) audioCtx.close().catch(() => {});
      if (root.parentElement === container) container.removeChild(root);
    },
  };
}
