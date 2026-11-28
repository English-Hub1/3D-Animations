import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _vec2 = new THREE.Vector2();
const _targetScale = new THREE.Vector3();

export const ARENA_LOADING_MOTION_MODES = ['gyro', 'pulse', 'warp', 'tilt'];

function detectSoftwareWebGL() {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function createBrushedMetalTexture(baseHex, highlightHex, shadowHex, maxAniso) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0.0, highlightHex);
  grad.addColorStop(0.4, baseHex);
  grad.addColorStop(0.75, shadowHex);
  grad.addColorStop(1.0, highlightHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 720; i++) {
    const y = (i / 720) * 512;
    const alpha = 0.03 + ((i * 29) % 10) * 0.004;
    ctx.strokeStyle = i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(20,24,32,${alpha})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y + ((i % 7) - 3) * 0.9);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAniso;
  return tex;
}

function createParticleGlowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    1,
    size / 2,
    size / 2,
    size * 0.48,
  );
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.22, 'rgba(186, 230, 253, 0.85)');
  grad.addColorStop(0.55, 'rgba(56, 189, 248, 0.25)');
  grad.addColorStop(1.0, 'rgba(56, 189, 248, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createNebulaArenaTexture(maxAniso) {
  const w = 1536;
  const h = 864;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Deep cosmic night sky to dark reflective arena floor gradient
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0.0, '#04060d');
  bg.addColorStop(0.45, '#09101d');
  bg.addColorStop(0.68, '#101828');
  bg.addColorStop(0.75, '#0b101c');
  bg.addColorStop(1.0, '#04060c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Upper-left luminous cyan/teal cosmic nebula clouds (matching reference sky)
  const nebLeft1 = ctx.createRadialGradient(w * 0.16, h * 0.24, 10, w * 0.18, h * 0.26, w * 0.34);
  nebLeft1.addColorStop(0.0, 'rgba(125, 211, 252, 0.34)');
  nebLeft1.addColorStop(0.32, 'rgba(56, 189, 248, 0.20)');
  nebLeft1.addColorStop(0.68, 'rgba(30, 58, 138, 0.12)');
  nebLeft1.addColorStop(1.0, 'rgba(5, 8, 17, 0)');
  ctx.fillStyle = nebLeft1;
  ctx.fillRect(0, 0, w, h);

  const nebLeft2 = ctx.createRadialGradient(w * 0.28, h * 0.16, 10, w * 0.28, h * 0.2, w * 0.22);
  nebLeft2.addColorStop(0.0, 'rgba(186, 230, 253, 0.24)');
  nebLeft2.addColorStop(0.45, 'rgba(56, 189, 248, 0.10)');
  nebLeft2.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = nebLeft2;
  ctx.fillRect(0, 0, w, h);

  // Upper-right dusty violet/indigo cosmic nebula mist
  const nebRight1 = ctx.createRadialGradient(w * 0.78, h * 0.22, 12, w * 0.76, h * 0.25, w * 0.3);
  nebRight1.addColorStop(0.0, 'rgba(139, 92, 246, 0.22)');
  nebRight1.addColorStop(0.45, 'rgba(88, 28, 135, 0.14)');
  nebRight1.addColorStop(0.8, 'rgba(30, 41, 59, 0.08)');
  nebRight1.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = nebRight1;
  ctx.fillRect(0, 0, w, h);

  // Subtle dark cosmic dust lanes & bokeh stars
  let seed = 7331;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 95; i++) {
    const sx = rand() * w;
    const sy = rand() * h * 0.65;
    const sr = 0.7 + rand() * 2.1;
    const alpha = 0.08 + rand() * 0.28;
    ctx.fillStyle = i % 3 === 0 ? `rgba(186, 230, 253, ${alpha})` : `rgba(226, 232, 240, ${alpha})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft futuristic stadium / arena silhouette on the right horizon (out-of-focus depth)
  ctx.save();
  ctx.filter = 'blur(3.5px)';
  ctx.globalAlpha = 0.34;
  const stX = w * 0.72;
  const stY = h * 0.65;

  // Outer stadium roof rim
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.ellipse(stX, stY - 78, w * 0.22, h * 0.09, -0.04, Math.PI * 1.06, Math.PI * 1.94);
  ctx.stroke();

  // Mid structural ring
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(stX, stY - 40, w * 0.23, h * 0.095, -0.04, Math.PI * 1.06, Math.PI * 1.94);
  ctx.stroke();

  // Lower tier ring
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(stX, stY - 4, w * 0.24, h * 0.1, -0.04, Math.PI * 1.06, Math.PI * 1.94);
  ctx.stroke();

  // Diagonal truss pillars & arena bay supports
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 5;
  for (let i = 0; i <= 11; i++) {
    const t = i / 11;
    const a = Math.PI * (1.07 + t * 0.85);
    const xTop = stX + Math.cos(a) * (w * 0.218);
    const yTop = stY - 78 + Math.sin(a) * (h * 0.09);
    const xBot = stX + Math.cos(a + 0.03) * (w * 0.244);
    const yBot = stY + 14 + Math.sin(a + 0.03) * (h * 0.105);
    ctx.beginPath();
    ctx.moveTo(xTop, yTop);
    ctx.lineTo(xBot, yBot);
    ctx.stroke();
  }

  // Subtle illuminated stadium inner glow
  const arenaGlow = ctx.createRadialGradient(stX, stY - 35, 10, stX, stY - 35, w * 0.18);
  arenaGlow.addColorStop(0.0, 'rgba(186, 230, 253, 0.22)');
  arenaGlow.addColorStop(0.6, 'rgba(100, 116, 139, 0.08)');
  arenaGlow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = arenaGlow;
  ctx.fillRect(stX - w * 0.25, stY - h * 0.22, w * 0.5, h * 0.35);
  ctx.restore();

  // Center atmospheric aura behind the emblem
  const centerAura = ctx.createRadialGradient(w * 0.5, h * 0.42, 20, w * 0.5, h * 0.44, w * 0.34);
  centerAura.addColorStop(0.0, 'rgba(125, 211, 252, 0.26)');
  centerAura.addColorStop(0.45, 'rgba(56, 189, 248, 0.10)');
  centerAura.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = centerAura;
  ctx.fillRect(0, 0, w, h);

  // Soft atmospheric horizon mist band separating sky & glossy floor
  const horizonBand = ctx.createLinearGradient(0, h * 0.58, 0, h * 0.82);
  horizonBand.addColorStop(0.0, 'rgba(15, 23, 42, 0)');
  horizonBand.addColorStop(0.45, 'rgba(51, 65, 85, 0.32)');
  horizonBand.addColorStop(0.65, 'rgba(15, 23, 42, 0.55)');
  horizonBand.addColorStop(1.0, 'rgba(5, 7, 14, 0.85)');
  ctx.fillStyle = horizonBand;
  ctx.fillRect(0, h * 0.58, w, h * 0.26);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function createFloorGlowTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.03,
    size / 2,
    size / 2,
    size * 0.48,
  );
  grad.addColorStop(0.0, 'rgba(148, 163, 184, 0.32)');
  grad.addColorStop(0.28, 'rgba(125, 211, 252, 0.22)');
  grad.addColorStop(0.58, 'rgba(56, 189, 248, 0.08)');
  grad.addColorStop(1.0, 'rgba(5, 8, 17, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMetallicTextTexture(text, progress, maxAniso) {
  const w = 2048;
  const h = 384;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  drawMetallicText(ctx, w, h, text, progress);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return { canvas, ctx, tex };
}

function drawMetallicText(ctx, w, h, text, progress) {
  ctx.clearRect(0, 0, w, h);

  const label = String(text || 'Connecting to the Arena').trim() || 'Connecting to the Arena';
  const hasProgress = typeof progress === 'number' && Number.isFinite(progress);
  const fullLabel = hasProgress
    ? `${label} (${Math.max(0, Math.min(100, Math.round(progress)))}%)`
    : label;

  let fontSize = 154;
  ctx.font = `700 ${fontSize}px "Outfit", "DM Sans", system-ui, -apple-system, sans-serif`;
  while (ctx.measureText(fullLabel).width > w - 80 && fontSize > 56) {
    fontSize -= 4;
    ctx.font = `700 ${fontSize}px "Outfit", "DM Sans", system-ui, -apple-system, sans-serif`;
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const centerX = w / 2;
  const centerY = hasProgress ? h * 0.42 : h * 0.5;

  // Soft outer cyan-silver atmospheric glow behind letters
  ctx.save();
  ctx.shadowColor = 'rgba(125, 211, 252, 0.48)';
  ctx.shadowBlur = 28;
  ctx.fillStyle = 'rgba(186, 230, 253, 0.25)';
  ctx.fillText(fullLabel, centerX, centerY);
  ctx.restore();

  // Extruded dark chrome bevel depth layers
  for (let d = 7; d >= 1; d--) {
    ctx.fillStyle = d > 3 ? '#1e293b' : '#475569';
    ctx.fillText(fullLabel, centerX, centerY + d * 2.0);
  }

  // Brushed silver-chrome metallic gradient face
  const faceGrad = ctx.createLinearGradient(0, centerY - fontSize * 0.55, 0, centerY + fontSize * 0.55);
  faceGrad.addColorStop(0.0, '#ffffff');
  faceGrad.addColorStop(0.28, '#dbeafe');
  faceGrad.addColorStop(0.52, '#cbd5e1');
  faceGrad.addColorStop(0.78, '#7c8aa0');
  faceGrad.addColorStop(1.0, '#e2e8f0');

  ctx.fillStyle = faceGrad;
  ctx.fillText(fullLabel, centerX, centerY);

  // Subtle bright top rim highlight
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.52)';
  ctx.strokeText(fullLabel, centerX, centerY);

  // Optional progress bar beneath text when numeric progress is provided
  if (hasProgress) {
    const pct = Math.max(0, Math.min(100, progress)) / 100;
    const barW = 880;
    const barH = 16;
    const barX = (w - barW) / 2;
    const barY = h * 0.8;

    ctx.fillStyle = 'rgba(148, 163, 184, 0.24)';
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW, barH, 8);
    ctx.fill();

    if (pct > 0) {
      const barGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
      barGrad.addColorStop(0.0, '#38bdf8');
      barGrad.addColorStop(0.55, '#bae6fd');
      barGrad.addColorStop(1.0, '#e8d49c');
      ctx.fillStyle = barGrad;
      ctx.beginPath();
      ctx.roundRect(barX, barY, Math.max(barH, barW * pct), barH, 8);
      ctx.fill();
    }
  }
}

function buildBeveledRingGeometry(outerR, innerR, depth = 0.22, bevel = 0.05) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.85,
    bevelSegments: 5,
    curveSegments: 72,
  });
  geo.center();
  return geo;
}

function buildSpiralArcRingGeometry(radius, tubeRadius, arcSpan = Math.PI * 1.82) {
  const pts = [];
  const segs = 72;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const a = t * arcSpan;
    const r = radius + Math.sin(t * Math.PI) * 0.045;
    const z = (t - 0.5) * 0.14;
    pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, z));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, 72, tubeRadius, 20, false);
}

function createPlasmaAuraMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 1.0 },
      uPulse: { value: 0.0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uIntensity;
      uniform float uPulse;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.05;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 centered = (vUv - 0.5) * 2.0;
        float r = length(centered);
        float angle = atan(centered.y, centered.x);

        // Swirling polar coordinates around the gyroscopic ring radius
        float swirl1 = fbm(vec2(angle * 2.6 - uTime * 0.9, r * 4.5 - uTime * 0.35));
        float swirl2 = fbm(vec2(angle * 4.0 + uTime * 1.25, r * 6.0 + uTime * 0.25));

        // Main outer ring aura band + inner core ring aura band
        float outerBand = exp(-pow((r - 0.72) * 5.2, 2.0));
        float innerBand = exp(-pow((r - 0.44) * 6.5, 2.0));
        float wisp = smoothstep(0.28, 0.85, swirl1 * 0.65 + swirl2 * 0.5);

        float alpha = (outerBand * 0.72 + innerBand * 0.58) * (0.45 + wisp * 0.95);
        alpha *= smoothstep(1.0, 0.84, r);
        alpha *= (0.72 + uIntensity * 0.28 + uPulse * 0.55);

        vec3 deepCyan = vec3(0.18, 0.65, 0.98);
        vec3 iceBlue = vec3(0.68, 0.91, 1.0);
        vec3 coreWhite = vec3(0.95, 0.99, 1.0);

        vec3 col = mix(deepCyan, iceBlue, wisp);
        col = mix(col, coreWhite, smoothstep(0.65, 1.0, wisp) * 0.65 + uPulse * 0.3);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
}

function playArenaChime(audioState) {
  if (!audioState.enabled || typeof window === 'undefined' || audioState.volume <= 0.001) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioState.ctx) audioState.ctx = new AudioCtx();
    if (audioState.ctx.state === 'suspended') audioState.ctx.resume();

    const freqs = [392.0, 523.25, 659.25, 783.99];
    freqs.forEach((freq, i) => {
      const now = audioState.ctx.currentTime + i * 0.055;
      const osc = audioState.ctx.createOscillator();
      const gain = audioState.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.07 * audioState.volume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
      osc.connect(gain);
      gain.connect(audioState.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.34);
    });
  } catch {
    // Ignore Web Audio restriction errors
  }
}

/**
 * Create and mount the living 3D "Connecting to the Arena" Loading Widget.
 */
export function createArenaLoading3DWidget(container, userOptions = {}) {
  if (!container) {
    throw new Error('createArenaLoading3DWidget requires a valid DOM container element.');
  }

  const options = {
    text: 'Connecting to the Arena',
    progress: null, // null for continuous indeterminate loading, or 0..100
    motionMode: 'gyro', // 'gyro' | 'pulse' | 'warp' | 'tilt'
    speed: 1.0,
    intensity: 1.0,
    background: '#060911', // Pass 'transparent' to overlay on any app or game
    showStudioFloor: true,
    showText: true,
    enableOrbit: true,
    enableSoundFeedback: true,
    masterVolume: 75,
    onPulse: null,
    onContextLost: null,
    ...userOptions,
  };

  let loadingText = String(options.text || 'Connecting to the Arena');
  let progressValue =
    typeof options.progress === 'number' && Number.isFinite(options.progress)
      ? Math.max(0, Math.min(100, options.progress))
      : null;
  let motionMode = ARENA_LOADING_MOTION_MODES.includes(options.motionMode)
    ? options.motionMode
    : 'gyro';
  let speed = Math.max(0.2, Math.min(2.8, Number(options.speed) || 1.0));
  let intensity = Math.max(0.2, Math.min(2.2, Number(options.intensity) || 1.0));

  const audioState = {
    ctx: null,
    enabled: Boolean(options.enableSoundFeedback),
    volume: Math.max(0, Math.min(1, Number(options.masterVolume) / 100)),
  };

  const isSoftwareGl = detectSoftwareWebGL();
  const isTransparent = options.background === 'transparent';

  const scene = new THREE.Scene();
  if (!isTransparent) {
    const bgColor = new THREE.Color(options.background);
    scene.background = bgColor;
    scene.fog = new THREE.FogExp2(bgColor, 0.045);
  }

  const width = container.clientWidth || 640;
  const height = container.clientHeight || 420;
  const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 80);
  const DEFAULT_CAM_POS = new THREE.Vector3(0, 0.15, 7.2);
  const DEFAULT_TARGET = new THREE.Vector3(0, -0.18, 0);
  camera.position.copy(DEFAULT_CAM_POS);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: isTransparent,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.touchAction = 'none';
  container.appendChild(renderer.domElement);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  pmremGenerator.dispose();

  // Warm gold-key + cool ice-blue rim & hemisphere studio lighting
  const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.9);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff4d6, 1.55);
  keyLight.position.set(3.4, 5.2, 4.8);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  const cyanRimLight = new THREE.DirectionalLight(0x7dd3fc, 1.15);
  cyanRimLight.position.set(-4.5, 1.6, -2.5);
  scene.add(cyanRimLight);

  const coreGlowLight = new THREE.PointLight(0x7dd3fc, 1.8, 7.5);
  coreGlowLight.position.set(0, 0.25, 0.6);
  scene.add(coreGlowLight);

  const disposables = [];
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  // Atmospheric Cosmic Arena Backdrop + Grounded Reflective Floor
  let backdropMesh = null;
  let floorGlowMesh = null;
  if (options.showStudioFloor && !isTransparent) {
    const backdropTex = createNebulaArenaTexture(maxAniso);
    const backdropGeo = new THREE.PlaneGeometry(34, 19.125);
    const backdropMat = new THREE.MeshBasicMaterial({
      map: backdropTex,
      transparent: false,
      depthWrite: false,
      fog: false,
    });
    backdropMesh = new THREE.Mesh(backdropGeo, backdropMat);
    backdropMesh.position.set(0, 0.15, -12.5);
    backdropMesh.renderOrder = -2;
    scene.add(backdropMesh);
    disposables.push(backdropTex, backdropGeo, backdropMat);

    const glowTex = createFloorGlowTexture();
    const glowGeo = new THREE.PlaneGeometry(7.2, 3.8);
    const glowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.9,
      fog: false,
    });
    floorGlowMesh = new THREE.Mesh(glowGeo, glowMat);
    floorGlowMesh.rotation.x = -Math.PI / 2;
    floorGlowMesh.position.set(0, -1.62, 0.15);
    scene.add(floorGlowMesh);
    disposables.push(glowTex, glowGeo, glowMat);
  }

  // Procedural brushed champagne-gold & silver-platinum materials
  const goldTex = createBrushedMetalTexture('#d8c38c', '#f8ebd0', '#9f864f', maxAniso);
  const silverTex = createBrushedMetalTexture('#cfd6e1', '#f8fafc', '#828b99', maxAniso);
  const alloyTex = createBrushedMetalTexture('#d6ceb9', '#f3efe4', '#978f7d', maxAniso);
  disposables.push(goldTex, silverTex, alloyTex);

  const outerGoldMat = new THREE.MeshPhysicalMaterial({
    map: goldTex,
    color: 0xffffff,
    metalness: 0.93,
    roughness: 0.19,
    anisotropy: 0.85,
    clearcoat: 0.5,
    clearcoatRoughness: 0.14,
  });

  const middleAlloyMat = new THREE.MeshPhysicalMaterial({
    map: alloyTex,
    color: 0xffffff,
    metalness: 0.92,
    roughness: 0.17,
    anisotropy: 0.85,
    clearcoat: 0.55,
    clearcoatRoughness: 0.12,
  });

  const innerSilverMat = new THREE.MeshPhysicalMaterial({
    map: silverTex,
    color: 0xffffff,
    metalness: 0.94,
    roughness: 0.15,
    anisotropy: 0.9,
    clearcoat: 0.6,
    clearcoatRoughness: 0.1,
  });

  const energyRingMat = new THREE.MeshBasicMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const plasmaMatFront = createPlasmaAuraMaterial();
  const plasmaMatBack = createPlasmaAuraMaterial();
  disposables.push(
    outerGoldMat,
    middleAlloyMat,
    innerSilverMat,
    energyRingMat,
    plasmaMatFront,
    plasmaMatBack,
  );

  // Gyroscopic Multi-Ring Assembly (compact icon size balanced above enlarged title)
  const stageGroup = new THREE.Group();
  stageGroup.position.set(0, 0.08, 0);
  scene.add(stageGroup);

  const iconScaleGroup = new THREE.Group();
  iconScaleGroup.position.set(0, 0.44, 0);
  iconScaleGroup.scale.setScalar(0.66);
  stageGroup.add(iconScaleGroup);

  const ringAssembly = new THREE.Group();
  ringAssembly.position.set(0, 0, 0);
  iconScaleGroup.add(ringAssembly);

  // 1. Outer Champagne-Gold Beveled Ring
  const outerRingGeo = buildBeveledRingGeometry(1.36, 1.07, 0.24, 0.055);
  const outerRingMesh = new THREE.Mesh(outerRingGeo, outerGoldMat);
  outerRingMesh.castShadow = !isSoftwareGl;
  outerRingMesh.receiveShadow = !isSoftwareGl;

  // Precision chamfered rim accent on outer ring
  const outerRimGeo = new THREE.TorusGeometry(1.36, 0.025, 16, 80);
  const outerRimMesh = new THREE.Mesh(outerRimGeo, innerSilverMat);
  outerRimMesh.position.z = 0.08;

  const outerGroup = new THREE.Group();
  outerGroup.add(outerRingMesh, outerRimMesh);
  ringAssembly.add(outerGroup);

  // 2. Middle Interlocking Spiral Gold-Platinum Ring
  const middleRingGeo = buildBeveledRingGeometry(1.08, 0.85, 0.2, 0.045);
  const middleRingMesh = new THREE.Mesh(middleRingGeo, middleAlloyMat);
  middleRingMesh.castShadow = !isSoftwareGl;

  const spiralArcGeo = buildSpiralArcRingGeometry(0.99, 0.055, Math.PI * 1.75);
  const spiralArcMesh = new THREE.Mesh(spiralArcGeo, outerGoldMat);
  spiralArcMesh.castShadow = !isSoftwareGl;

  const middleGroup = new THREE.Group();
  middleGroup.rotation.set(0.18, -0.22, 0.4);
  middleGroup.add(middleRingMesh, spiralArcMesh);
  ringAssembly.add(middleGroup);

  // 3. Inner Brushed Silver-Platinum Ring + Interlock Collar
  const innerRingGeo = buildBeveledRingGeometry(0.82, 0.63, 0.18, 0.04);
  const innerRingMesh = new THREE.Mesh(innerRingGeo, innerSilverMat);
  innerRingMesh.castShadow = !isSoftwareGl;

  const innerArcGeo = buildSpiralArcRingGeometry(0.73, 0.042, Math.PI * 1.65);
  const innerArcMesh = new THREE.Mesh(innerArcGeo, innerSilverMat);

  const innerGroup = new THREE.Group();
  innerGroup.rotation.set(-0.22, 0.26, -0.5);
  innerGroup.add(innerRingMesh, innerArcMesh);
  ringAssembly.add(innerGroup);

  // 4. Inner Luminous Cyan Energy Ring
  const energyTorusGeo = new THREE.TorusGeometry(0.64, 0.022, 16, 72);
  const energyTorusMesh = new THREE.Mesh(energyTorusGeo, energyRingMat);
  energyTorusMesh.renderOrder = 4;
  ringAssembly.add(energyTorusMesh);

  // 5. Swirling Cyan Plasma Aura Planes (Front & Back)
  const plasmaGeo = new THREE.PlaneGeometry(3.9, 3.9);
  const plasmaFrontMesh = new THREE.Mesh(plasmaGeo, plasmaMatFront);
  plasmaFrontMesh.position.z = 0.18;
  plasmaFrontMesh.renderOrder = 5;
  ringAssembly.add(plasmaFrontMesh);

  const plasmaBackMesh = new THREE.Mesh(plasmaGeo, plasmaMatBack);
  plasmaBackMesh.position.z = -0.24;
  plasmaBackMesh.rotation.z = Math.PI * 0.4;
  plasmaBackMesh.renderOrder = 2;
  ringAssembly.add(plasmaBackMesh);

  // 6. Orbiting Ethereal Energy Sparks
  const sparkCount = 72;
  const sparkPositions = new Float32Array(sparkCount * 3);
  const sparkSeeds = new Float32Array(sparkCount * 3);
  for (let i = 0; i < sparkCount; i++) {
    const a = (i / sparkCount) * Math.PI * 2;
    const r = 0.72 + ((i * 37) % 100) * 0.011;
    sparkSeeds[i * 3] = a;
    sparkSeeds[i * 3 + 1] = r;
    sparkSeeds[i * 3 + 2] = (((i * 53) % 100) / 100 - 0.5) * 0.65;
    sparkPositions[i * 3] = Math.cos(a) * r;
    sparkPositions[i * 3 + 1] = Math.sin(a) * r;
    sparkPositions[i * 3 + 2] = sparkSeeds[i * 3 + 2];
  }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
  const sparkTex = createParticleGlowTexture();
  const sparkMat = new THREE.PointsMaterial({
    map: sparkTex,
    color: 0xbae6fd,
    size: 0.14,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const sparksMesh = new THREE.Points(sparkGeo, sparkMat);
  sparksMesh.renderOrder = 6;
  ringAssembly.add(sparksMesh);

  // 7. Invisible Raycast Hit Proxy for Click Pulse Interaction (Layer 1)
  const hitProxyGeo = new THREE.CircleGeometry(1.55, 24);
  const hitProxyMat = new THREE.MeshBasicMaterial({ visible: false });
  const hitDisc = new THREE.Mesh(hitProxyGeo, hitProxyMat);
  hitDisc.position.z = 0.35;
  hitDisc.layers.set(1);
  ringAssembly.add(hitDisc);

  disposables.push(
    outerRingGeo,
    outerRimGeo,
    middleRingGeo,
    spiralArcGeo,
    innerRingGeo,
    innerArcGeo,
    energyTorusGeo,
    plasmaGeo,
    sparkGeo,
    sparkTex,
    sparkMat,
    hitProxyGeo,
    hitProxyMat,
  );

  // 8. Enlarged 3D Floating Metallic Chrome Text ("Connecting to the Arena")
  const textBundle = createMetallicTextTexture(loadingText, progressValue, maxAniso);
  const textGeo = new THREE.PlaneGeometry(6.3, 1.18);
  const textMat = new THREE.MeshStandardMaterial({
    map: textBundle.tex,
    transparent: true,
    alphaTest: 0.04,
    roughness: 0.22,
    metalness: 0.88,
    emissive: 0x7dd3fc,
    emissiveIntensity: 0.18,
    depthWrite: false,
  });
  const textMesh = new THREE.Mesh(textGeo, textMat);
  textMesh.position.set(0, -0.92, 0.22);
  textMesh.visible = Boolean(options.showText);
  textMesh.renderOrder = 7;
  stageGroup.add(textMesh);
  disposables.push(textBundle.tex, textGeo, textMat);

  let controls = null;
  if (options.enableOrbit) {
    controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(DEFAULT_TARGET);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 12.0;
    controls.minPolarAngle = Math.PI * 0.2;
    controls.maxPolarAngle = Math.PI * 0.72;
    controls.update();
  }

  const raycaster = new THREE.Raycaster();
  raycaster.layers.set(1);

  let pointerNormX = 0;
  let pointerNormY = 0;
  let pointerDownX = 0;
  let pointerDownY = 0;
  let hoveredRing = false;
  let hoverBlend = 0;
  let pulseBoost = 0;
  let lastMoveTs = 0;
  let cameraTransitioning = false;

  if (controls) {
    controls.addEventListener('start', () => {
      cameraTransitioning = false;
    });
  }

  function checkHit(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    _vec2.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    _vec2.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(_vec2, camera);
    return raycaster.intersectObject(hitDisc, false).length > 0;
  }

  function triggerPulse(strength = 1.0) {
    pulseBoost = Math.min(2.2, Math.max(pulseBoost, Number(strength) || 1.0));
    playArenaChime(audioState);
    options.onPulse?.();
  }

  function onPointerMove(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNormX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerNormY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    const now = performance.now();
    if (now - lastMoveTs < 45) return;
    lastMoveTs = now;

    const hit = checkHit(e.clientX, e.clientY);
    if (hit !== hoveredRing) {
      hoveredRing = hit;
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
    }
  }

  function onPointerLeave() {
    pointerNormX = 0;
    pointerNormY = 0;
    hoveredRing = false;
    renderer.domElement.style.cursor = 'grab';
  }

  function onPointerDown(e) {
    pointerDownX = e.clientX;
    pointerDownY = e.clientY;
    if (cameraTransitioning) cameraTransitioning = false;
  }

  function onPointerUp(e) {
    if (Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) > 7) return;
    if (checkHit(e.clientX, e.clientY)) {
      triggerPulse(1.2);
    }
  }

  function onContextLost(e) {
    e.preventDefault();
    options.onContextLost?.(true);
  }

  function onContextRestored() {
    options.onContextLost?.(false);
  }

  const domEl = renderer.domElement;
  domEl.style.cursor = 'grab';
  domEl.addEventListener('pointermove', onPointerMove);
  domEl.addEventListener('pointerleave', onPointerLeave);
  domEl.addEventListener('pointerdown', onPointerDown);
  domEl.addEventListener('pointerup', onPointerUp);
  domEl.addEventListener('webglcontextlost', onContextLost);
  domEl.addEventListener('webglcontextrestored', onContextRestored);

  const resizeObserver = new ResizeObserver(() => {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  resizeObserver.observe(container);

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  const clock = new THREE.Clock();
  let phase = 0;
  let frameId = 0;
  let disposed = false;

  function afterDraw(cb) {
    const gl = renderer.getContext();
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (disposed) return;
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 80);
      }
    };
    frameId = window.setTimeout(poll, 5);
  }

  function tick() {
    if (disposed) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    const modeRate = motionMode === 'warp' ? 2.15 : motionMode === 'pulse' ? 1.2 : 1.0;
    phase += dt * speed * modeRate;

    hoverBlend = THREE.MathUtils.damp(hoverBlend, hoveredRing ? 1 : 0, 10, dt);
    pulseBoost = THREE.MathUtils.damp(pulseBoost, 0, 4.5, dt);

    const amp = intensity;
    const levitationY = Math.sin(phase * 1.4) * 0.075 * amp;

    // Continuous living motion across the 3 concentric brushed-metal rings
    if (motionMode === 'gyro') {
      outerGroup.rotation.set(
        Math.sin(phase * 0.7) * 0.14 * amp,
        Math.cos(phase * 0.55) * 0.22 * amp,
        phase * 0.28,
      );
      middleGroup.rotation.set(
        0.18 + Math.sin(phase * 0.95) * 0.34 * amp,
        -0.22 + Math.cos(phase * 0.8) * 0.38 * amp,
        -phase * 0.62,
      );
      innerGroup.rotation.set(
        -0.22 + Math.cos(phase * 1.15) * 0.38 * amp,
        0.26 + Math.sin(phase * 1.05) * 0.42 * amp,
        phase * 0.96,
      );
    } else if (motionMode === 'pulse') {
      const beat = Math.pow(Math.max(0, Math.sin(phase * 2.2)), 3);
      outerGroup.rotation.set(
        Math.sin(phase * 0.6) * 0.08 * amp,
        Math.cos(phase * 0.6) * 0.12 * amp,
        phase * 0.2,
      );
      middleGroup.rotation.set(
        0.15 + Math.sin(phase * 1.1) * 0.2 * amp,
        -0.18 + Math.cos(phase * 1.1) * 0.22 * amp,
        -phase * 0.45,
      );
      innerGroup.rotation.set(
        -0.18 + Math.cos(phase * 1.4) * 0.24 * amp,
        0.2 + Math.sin(phase * 1.4) * 0.24 * amp,
        phase * 0.75,
      );
      const pulseScale = 1 + beat * 0.065 * amp;
      _targetScale.setScalar(pulseScale + hoverBlend * 0.04 + pulseBoost * 0.08);
      ringAssembly.scale.lerp(_targetScale, 1 - Math.exp(-14 * dt));
    } else if (motionMode === 'warp') {
      outerGroup.rotation.set(
        Math.sin(phase * 1.1) * 0.24 * amp,
        Math.cos(phase * 0.9) * 0.35 * amp,
        phase * 0.65,
      );
      middleGroup.rotation.set(
        phase * 0.55 * amp,
        Math.sin(phase * 1.2) * 0.45 * amp,
        -phase * 1.15,
      );
      innerGroup.rotation.set(
        -phase * 0.75 * amp,
        phase * 0.65 * amp,
        phase * 1.65,
      );
    } else if (motionMode === 'tilt') {
      outerGroup.rotation.set(
        -pointerNormY * 0.28 * amp + Math.sin(phase * 0.7) * 0.04,
        pointerNormX * 0.34 * amp + Math.cos(phase * 0.7) * 0.04,
        phase * 0.22,
      );
      middleGroup.rotation.set(
        0.15 - pointerNormY * 0.36 * amp,
        -0.18 + pointerNormX * 0.42 * amp,
        -phase * 0.52,
      );
      innerGroup.rotation.set(
        -0.2 - pointerNormY * 0.44 * amp,
        0.22 + pointerNormX * 0.5 * amp,
        phase * 0.85,
      );
    }

    if (motionMode !== 'pulse') {
      const targetS = 1 + hoverBlend * 0.045 + pulseBoost * 0.09;
      _targetScale.setScalar(targetS);
      ringAssembly.scale.lerp(_targetScale, 1 - Math.exp(-12 * dt));
    }

    ringAssembly.position.y = levitationY;

    // Luminous inner energy ring + plasma shader turbulence
    const energyPulse = 0.75 + Math.sin(phase * 2.6) * 0.22 * amp + pulseBoost * 0.4;
    energyRingMat.opacity = THREE.MathUtils.clamp(energyPulse, 0.4, 1.0);
    energyTorusMesh.rotation.z = -phase * 0.9;
    energyTorusMesh.rotation.x = Math.sin(phase * 1.3) * 0.22 * amp;

    plasmaMatFront.uniforms.uTime.value = phase * 1.2;
    plasmaMatFront.uniforms.uIntensity.value = amp;
    plasmaMatFront.uniforms.uPulse.value = pulseBoost;

    plasmaMatBack.uniforms.uTime.value = -phase * 0.95 + 2.4;
    plasmaMatBack.uniforms.uIntensity.value = amp * 0.85;
    plasmaMatBack.uniforms.uPulse.value = pulseBoost;

    coreGlowLight.intensity = 1.6 + Math.sin(phase * 2.4) * 0.45 * amp + pulseBoost * 1.8;

    // Orbiting luminous sparks
    const posAttr = sparkGeo.attributes.position;
    for (let i = 0; i < sparkCount; i++) {
      const baseAngle = sparkSeeds[i * 3];
      const baseRadius = sparkSeeds[i * 3 + 1];
      const baseZ = sparkSeeds[i * 3 + 2];
      const orbitDir = i % 2 === 0 ? 1 : -1;
      const a = baseAngle + phase * (0.45 + (i % 5) * 0.12) * orbitDir;
      const r = baseRadius + Math.sin(phase * 1.8 + i) * 0.09 * amp + pulseBoost * 0.15;
      posAttr.setXYZ(
        i,
        Math.cos(a) * r,
        Math.sin(a) * r,
        baseZ + Math.cos(phase * 1.4 + i * 0.7) * 0.16 * amp,
      );
    }
    posAttr.needsUpdate = true;

    // Gentle floating breath on enlarged 3D metallic text
    textMesh.position.y = -0.92 + Math.sin(phase * 1.4 - 0.6) * 0.025 * amp;
    textMat.emissiveIntensity = 0.16 + Math.sin(phase * 2.2) * 0.06 + pulseBoost * 0.22;

    if (floorGlowMesh) {
      const glowScale = 1 - levitationY * 0.9 + pulseBoost * 0.14;
      floorGlowMesh.scale.set(glowScale, glowScale, 1);
      floorGlowMesh.material.opacity = THREE.MathUtils.clamp(
        0.82 - levitationY * 1.1 + pulseBoost * 0.2,
        0.45,
        1.0,
      );
    }

    if (cameraTransitioning && controls) {
      camera.position.lerp(DEFAULT_CAM_POS, 1 - Math.exp(-7 * dt));
      controls.target.lerp(DEFAULT_TARGET, 1 - Math.exp(-7 * dt));
      if (camera.position.distanceTo(DEFAULT_CAM_POS) < 0.015) {
        camera.position.copy(DEFAULT_CAM_POS);
        controls.target.copy(DEFAULT_TARGET);
        cameraTransitioning = false;
      }
    }

    if (controls) {
      controls.update();
    }

    renderer.render(scene, camera);

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }
  }

  tick();

  function refreshTextTexture() {
    drawMetallicText(
      textBundle.ctx,
      textBundle.canvas.width,
      textBundle.canvas.height,
      loadingText,
      progressValue,
    );
    textBundle.tex.needsUpdate = true;
  }

  return {
    setMotionMode: (nextMode) => {
      if (ARENA_LOADING_MOTION_MODES.includes(nextMode)) {
        motionMode = nextMode;
      }
    },
    setSpeed: (nextSpeed) => {
      speed = Math.max(0.2, Math.min(2.8, Number(nextSpeed) || 1.0));
    },
    setIntensity: (nextIntensity) => {
      intensity = Math.max(0.2, Math.min(2.2, Number(nextIntensity) || 1.0));
    },
    setText: (nextText) => {
      loadingText = String(nextText || 'Connecting to the Arena');
      refreshTextTexture();
    },
    setProgress: (nextProgress) => {
      if (nextProgress === null || nextProgress === undefined || nextProgress === '') {
        progressValue = null;
      } else {
        const num = Number(nextProgress);
        progressValue = Number.isFinite(num) ? Math.max(0, Math.min(100, num)) : null;
      }
      refreshTextTexture();
    },
    pulse: (strength = 1.1) => triggerPulse(strength),
    setAudioEnabled: (enabled) => {
      audioState.enabled = Boolean(enabled);
    },
    setMasterVolume: (percent) => {
      audioState.volume = Math.max(0, Math.min(1, Number(percent) / 100));
    },
    resetCamera: () => {
      cameraTransitioning = true;
    },
    destroy: () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      domEl.removeEventListener('pointermove', onPointerMove);
      domEl.removeEventListener('pointerleave', onPointerLeave);
      domEl.removeEventListener('pointerdown', onPointerDown);
      domEl.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('webglcontextlost', onContextLost);
      domEl.removeEventListener('webglcontextrestored', onContextRestored);
      controls?.dispose();
      disposables.forEach((d) => d.dispose?.());
      if (audioState.ctx) audioState.ctx.close().catch(() => {});
      renderer.dispose();
      if (domEl.parentElement === container) {
        container.removeChild(domEl);
      }
    },
  };
}
