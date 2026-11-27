/**
 * Zero-dependency 2.5D Living Trivia Result Card (No Three.js required).
 * Pops out or zooms out after the user selects a trivia option, displaying either:
 *   "Correct! +<points> Points"  OR  "Incorrect! The right answer was: <correctAnswer>"
 */
export function createTriviaResultImageWidget(container, userOptions = {}) {
  if (!container) {
    throw new Error('createTriviaResultImageWidget requires a valid DOM container element.');
  }

  const options = {
    isCorrect: true,
    points: 150,
    pointsLabel: 'Points',
    correctAnswer: 'Jupiter',
    incorrectPrefix: 'Incorrect! The right answer was:',
    customText: '',
    entranceMotion: 'popOut', // 'popOut' | 'zoomOut' | 'flipIn' | 'dropBounce'
    speed: 1.0,
    visible: true,
    onClick: null,
    ...userOptions,
  };

  let state = { ...options };
  let speed = Math.max(0.3, Math.min(2.5, Number(options.speed) || 1.0));
  let entranceMotion = options.entranceMotion || 'popOut';
  let visible = Boolean(options.visible);
  let pointerTiltX = 0;
  let pointerTiltY = 0;
  let entranceProgress = 1;
  let phase = 0;
  let rafId = 0;
  let disposed = false;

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

  const card = document.createElement('div');
  card.style.cssText = [
    'position: relative',
    'width: min(92%, 560px)',
    'padding: 36px 32px 30px',
    'border-radius: 24px',
    'cursor: pointer',
    'transform-style: preserve-3d',
    'will-change: transform, opacity',
    'text-align: center',
    'font-family: "Outfit", "Inter", system-ui, -apple-system, sans-serif',
    'color: #f8fafc',
    'box-sizing: border-box',
  ].join(';');

  const badge = document.createElement('div');
  badge.style.cssText = [
    'width: 64px',
    'height: 64px',
    'margin: -68px auto 16px',
    'border-radius: 9999px',
    'display: flex',
    'align-items: center',
    'justify-content: center',
    'font-size: 30px',
    'font-weight: 800',
    'transform: translateZ(26px)',
  ].join(';');

  const pill = document.createElement('div');
  pill.style.cssText = [
    'display: inline-block',
    'padding: 6px 20px',
    'border-radius: 9999px',
    'font-size: 13px',
    'font-weight: 800',
    'letter-spacing: 0.08em',
    'margin-bottom: 14px',
    'transform: translateZ(14px)',
  ].join(';');

  const prefixEl = document.createElement('div');
  prefixEl.style.cssText = [
    'font-size: 16px',
    'font-weight: 600',
    'margin-bottom: 8px',
    'opacity: 0.9',
    'transform: translateZ(12px)',
  ].join(';');

  const mainEl = document.createElement('div');
  mainEl.style.cssText = [
    'font-size: clamp(24px, 3.5vw, 38px)',
    'font-weight: 800',
    'line-height: 1.2',
    'transform: translateZ(22px)',
    'word-break: break-word',
  ].join(';');

  card.append(badge, pill, prefixEl, mainEl);
  root.appendChild(card);
  container.appendChild(root);

  function formatPoints(pts, label) {
    if (typeof pts === 'string') {
      const s = pts.trim();
      if (!s) return `+0 ${label}`;
      if (/points|pts|xp/i.test(s)) return s.startsWith('+') ? s : `+${s}`;
      return `${s.startsWith('+') ? s : `+${s}`} ${label}`;
    }
    const n = Number.isFinite(Number(pts)) ? Number(pts) : 0;
    return `${n >= 0 ? '+' : ''}${n} ${label}`;
  }

  function renderContent() {
    const ok = Boolean(state.isCorrect);
    if (ok) {
      card.style.background =
        'radial-gradient(circle at 50% 25%, #0b3329 0%, #091622 60%, #070b12 100%)';
      card.style.border = '2px solid rgba(52, 211, 153, 0.72)';
      card.style.boxShadow =
        '0 24px 60px rgba(16, 185, 129, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.14)';

      badge.textContent = '✓';
      badge.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      badge.style.color = '#ecfdf5';
      badge.style.border = '3px solid #6ee7b7';
      badge.style.boxShadow = '0 10px 28px rgba(16, 185, 129, 0.5)';

      pill.style.display = 'none';

      if (state.customText) {
        prefixEl.style.display = 'none';
        mainEl.textContent = state.customText;
      } else {
        prefixEl.style.display = 'block';
        prefixEl.textContent = 'Correct!';
        prefixEl.style.fontSize = 'clamp(28px, 4vw, 42px)';
        prefixEl.style.fontWeight = '800';
        prefixEl.style.color = '#ecfdf5';
        prefixEl.style.opacity = '1';
        prefixEl.style.marginBottom = '10px';

        mainEl.textContent = formatPoints(state.points, state.pointsLabel || 'Points');
      }
      mainEl.style.color = '#6ee7b7';
    } else {
      card.style.background =
        'radial-gradient(circle at 50% 25%, #3a0e1e 0%, #190d19 60%, #080910 100%)';
      card.style.border = '2px solid rgba(251, 113, 133, 0.72)';
      card.style.boxShadow =
        '0 24px 60px rgba(244, 63, 94, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.12)';

      badge.textContent = '✕';
      badge.style.background = 'linear-gradient(135deg, #f43f5e, #be123c)';
      badge.style.color = '#fff1f2';
      badge.style.border = '3px solid #fda4af';
      badge.style.boxShadow = '0 10px 28px rgba(244, 63, 94, 0.5)';

      pill.style.display = 'inline-block';
      pill.textContent = 'INCORRECT!';
      pill.style.background = 'rgba(244, 63, 94, 0.18)';
      pill.style.border = '1.5px solid #fb7185';
      pill.style.color = '#fda4af';

      prefixEl.style.display = 'block';
      prefixEl.textContent = state.incorrectPrefix || 'Incorrect! The right answer was:';
      prefixEl.style.fontSize = '16px';
      prefixEl.style.fontWeight = '600';
      prefixEl.style.color = '#fecdd3';
      prefixEl.style.opacity = '0.9';
      prefixEl.style.marginBottom = '8px';

      mainEl.textContent = state.customText || state.correctAnswer || '...';
      mainEl.style.color = '#fde68a';
    }
  }

  renderContent();
  entranceProgress = visible ? 0 : 1;

  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    pointerTiltX = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    pointerTiltY = -((e.clientY - rect.top) / rect.height - 0.5) * 10;
  });

  card.addEventListener('pointerleave', () => {
    pointerTiltX = 0;
    pointerTiltY = 0;
  });

  card.addEventListener('click', () => {
    entranceProgress = 0;
    options.onClick?.({ ...state });
  });

  let last = performance.now();
  function animate(now) {
    if (disposed) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    phase += dt * speed;

    if (!visible) {
      card.style.opacity = '0';
      card.style.pointerEvents = 'none';
      rafId = requestAnimationFrame(animate);
      return;
    }

    card.style.opacity = '1';
    card.style.pointerEvents = 'auto';

    if (entranceProgress < 1) {
      entranceProgress = Math.min(1, entranceProgress + (dt * Math.max(0.7, speed)) / 0.65);
    }

    const p = entranceProgress;
    let entScale = 1;
    let entY = 0;
    let entRotY = 0;

    if (p < 1) {
      if (entranceMotion === 'zoomOut') {
        const ease = 1 - Math.pow(1 - p, 3);
        entScale = 1.65 - 0.65 * ease;
      } else if (entranceMotion === 'flipIn') {
        const ease = 1 - Math.pow(1 - p, 3);
        entScale = 0.35 + 0.65 * ease;
        entRotY = (1 - ease) * 360;
      } else if (entranceMotion === 'dropBounce') {
        const c4 = (2 * Math.PI) / 3;
        const bounce = Math.pow(2, -9 * p) * Math.sin((p * 10 - 0.75) * c4) + 1;
        entY = (1 - bounce) * -120;
      } else {
        const c1 = 1.70158;
        const c3 = c1 + 1;
        entScale = Math.max(0.1, 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2));
      }
    }

    const floatY = Math.sin(phase * 1.9) * 6 + entY;
    const rotX = Math.sin(phase * 1.2) * 2.5 + pointerTiltY;
    const rotY = Math.cos(phase * 0.95) * 4 + pointerTiltX + entRotY;
    card.style.transform = `translateY(${floatY.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${entScale.toFixed(4)})`;

    rafId = requestAnimationFrame(animate);
  }
  rafId = requestAnimationFrame(animate);

  return {
    showResult: (result = {}) => {
      state = { ...state, ...result };
      if (result.entranceMotion) entranceMotion = result.entranceMotion;
      visible = true;
      entranceProgress = 0;
      renderContent();
    },
    hide: () => {
      visible = false;
    },
    replayEntrance: (motion) => {
      if (motion) entranceMotion = motion;
      visible = true;
      entranceProgress = 0;
    },
    setEntranceMotion: (motion) => {
      entranceMotion = motion || 'popOut';
    },
    setSpeed: (nextSpeed) => {
      speed = Math.max(0.3, Math.min(2.5, Number(nextSpeed) || 1.0));
    },
    destroy: () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (root.parentElement === container) container.removeChild(root);
    },
  };
}
