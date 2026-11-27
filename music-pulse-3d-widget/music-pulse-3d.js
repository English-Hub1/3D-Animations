import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _vec2 = new THREE.Vector2();
const _targetScale = new THREE.Vector3();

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

function createRoundedSquareShape(size, radius) {
  const half = size / 2;
  const r = Math.min(radius, half * 0.48);
  const shape = new THREE.Shape();
  shape.moveTo(-half + r, -half);
  shape.lineTo(half - r, -half);
  shape.quadraticCurveTo(half, -half, half, -half + r);
  shape.lineTo(half, half - r);
  shape.quadraticCurveTo(half, half, half - r, half);
  shape.lineTo(-half + r, half);
  shape.quadraticCurveTo(-half, half, -half, half - r);
  shape.lineTo(-half, -half + r);
  shape.quadraticCurveTo(-half, -half, -half + r, -half);
  return shape;
}

function createRoundedSquareRingShape(outerSize, innerSize, outerRadius, innerRadius) {
  const outer = createRoundedSquareShape(outerSize, outerRadius);
  const half = innerSize / 2;
  const r = Math.min(innerRadius, half * 0.48);
  const hole = new THREE.Path();
  // Clockwise inner cutout
  hole.moveTo(-half + r, -half);
  hole.quadraticCurveTo(-half, -half, -half, -half + r);
  hole.lineTo(-half, half - r);
  hole.quadraticCurveTo(-half, half, -half + r, half);
  hole.lineTo(half - r, half);
  hole.quadraticCurveTo(half, half, half, half - r);
  hole.lineTo(half, -half + r);
  hole.quadraticCurveTo(half, -half, half - r, -half);
  hole.lineTo(-half + r, -half);
  outer.holes.push(hole);
  return outer;
}

function applyPlanarUVs(geometry, minX, maxX, minY, maxY, offsetX = 0, offsetY = 0, rotZ = 0) {
  const pos = geometry.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  const spanX = maxX - minX || 1;
  const spanY = maxY - minY || 1;
  const cos = Math.cos(rotZ);
  const sin = Math.sin(rotZ);
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const gx = offsetX + vx * cos - vy * sin;
    const gy = offsetY + vx * sin + vy * cos;
    uv[i * 2] = THREE.MathUtils.clamp((gx - minX) / spanX, 0, 1);
    uv[i * 2 + 1] = THREE.MathUtils.clamp((gy - minY) / spanY, 0, 1);
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

function createObsidianCoreTexture(maxAnisotropy) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#050812';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle cyan glow on left & magenta glow on right inside deep obsidian plate
  const leftGlow = ctx.createRadialGradient(130, 230, 12, 130, 230, 230);
  leftGlow.addColorStop(0, 'rgba(0, 210, 255, 0.24)');
  leftGlow.addColorStop(0.55, 'rgba(37, 99, 235, 0.08)');
  leftGlow.addColorStop(1, 'rgba(5, 8, 18, 0)');
  ctx.fillStyle = leftGlow;
  ctx.fillRect(0, 0, 512, 512);

  const rightGlow = ctx.createRadialGradient(382, 235, 12, 382, 235, 230);
  rightGlow.addColorStop(0, 'rgba(236, 72, 153, 0.22)');
  rightGlow.addColorStop(0.55, 'rgba(139, 92, 246, 0.09)');
  rightGlow.addColorStop(1, 'rgba(5, 8, 18, 0)');
  ctx.fillStyle = rightGlow;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createRingHaloTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Dual-tone cyan-left / magenta-right ring aura
  const leftAura = ctx.createRadialGradient(185, 256, 30, 210, 256, 220);
  leftAura.addColorStop(0, 'rgba(0, 229, 255, 0.55)');
  leftAura.addColorStop(0.5, 'rgba(59, 130, 246, 0.22)');
  leftAura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = leftAura;
  ctx.fillRect(0, 0, 512, 512);

  const rightAura = ctx.createRadialGradient(327, 256, 30, 302, 256, 220);
  rightAura.addColorStop(0, 'rgba(244, 63, 148, 0.55)');
  rightAura.addColorStop(0.5, 'rgba(168, 85, 247, 0.22)');
  rightAura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = rightAura;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGlassSheenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Crisp diagonal glass reflection across top-right corner like the reference tile
  const grad = ctx.createLinearGradient(70, 210, 245, 20);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 0)');
  grad.addColorStop(0.58, 'rgba(255, 255, 255, 0)');
  grad.addColorStop(0.60, 'rgba(219, 234, 254, 0.14)');
  grad.addColorStop(0.85, 'rgba(255, 255, 255, 0.08)');
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.18)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createNeonSpectrumTexture(maxAnisotropy) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 128, 512, 128);
  grad.addColorStop(0.0, '#00f0ff');
  grad.addColorStop(0.28, '#2589ff');
  grad.addColorStop(0.54, '#7c3aed');
  grad.addColorStop(0.78, '#d946ef');
  grad.addColorStop(1.0, '#ff2e93');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createIridescentRimTexture(maxAnisotropy) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Rich base sweep: Cyan (bottom-left) -> Royal Blue -> Violet -> Coral Orange (top-right)
  const baseGrad = ctx.createLinearGradient(0, 512, 512, 0);
  baseGrad.addColorStop(0.0, '#00f5ff');
  baseGrad.addColorStop(0.32, '#2563eb');
  baseGrad.addColorStop(0.62, '#a855f7');
  baseGrad.addColorStop(0.84, '#f43f5e');
  baseGrad.addColorStop(1.0, '#fb923c');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Top-left bright cyan corner boost
  const tl = ctx.createRadialGradient(40, 40, 10, 40, 40, 320);
  tl.addColorStop(0, 'rgba(0, 245, 255, 0.95)');
  tl.addColorStop(0.5, 'rgba(56, 189, 248, 0.45)');
  tl.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = tl;
  ctx.fillRect(0, 0, 512, 512);

  // Bottom-right emerald / mint neon accent like the reference corner
  const br = ctx.createRadialGradient(470, 470, 10, 470, 470, 240);
  br.addColorStop(0, 'rgba(52, 211, 153, 0.95)');
  br.addColorStop(0.45, 'rgba(45, 212, 191, 0.45)');
  br.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = br;
  ctx.fillRect(0, 0, 512, 512);

  // Mid-right magenta / rose glow
  const mr = ctx.createRadialGradient(490, 260, 10, 490, 260, 200);
  mr.addColorStop(0, 'rgba(244, 63, 148, 0.85)');
  mr.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = mr;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createFloorGlowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.05,
    size / 2,
    size / 2,
    size * 0.5,
  );
  grad.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
  grad.addColorStop(0.45, 'rgba(168, 85, 247, 0.14)');
  grad.addColorStop(1, 'rgba(11, 14, 20, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Web Audio API Song Analyzer + Built-in Demo Song Synthesizer.
 * Measures real-time RMS loudness (0..1) and 20-band frequency spectrum
 * from any connected <audio>, AudioNode, MediaStream, or built-in synth track.
 */
class SongLoudnessEngine {
  constructor() {
    this.ctx = null;
    this.analyser = null;
    this.freqData = null;
    this.timeData = null;
    this.mediaElements = new WeakMap();
    this.masterGain = null;
    this.demoPlaying = false;
    this.demoTimer = null;
    this.demoStep = 0;
    this.demoBeatPulse = 0;
    this.volume = 0.75;
    this.spectrum = new Float32Array(20);
    this.loudness = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.72;
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      this.analyser.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.freqData = new Uint8Array(this.analyser.frequencyBinCount);
      this.timeData = new Uint8Array(this.analyser.fftSize);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setVolume(norm) {
    this.volume = Math.max(0, Math.min(1, norm));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.03);
    }
  }

  connectAudioElement(audioEl) {
    const ctx = this.ensureContext();
    if (!ctx || !this.analyser || !audioEl) return;

    let source = this.mediaElements.get(audioEl);
    if (!source) {
      source = ctx.createMediaElementSource(audioEl);
      this.mediaElements.set(audioEl, source);
      source.connect(this.analyser);
    }
  }

  connectAudioNode(node) {
    const ctx = this.ensureContext();
    if (!ctx || !this.analyser || !node) return;
    node.connect(this.analyser);
  }

  connectStream(mediaStream) {
    const ctx = this.ensureContext();
    if (!ctx || !this.analyser || !mediaStream) return null;
    const source = ctx.createMediaStreamSource(mediaStream);
    source.connect(this.analyser);
    return source;
  }

  triggerNoteHit(freq = 392, duration = 0.25, peak = 0.22) {
    const ctx = this.ensureContext();
    if (!ctx || !this.analyser) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(peak, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(this.analyser);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  setDemoSongPlaying(playing) {
    if (playing === this.demoPlaying) return;
    this.demoPlaying = playing;

    if (!playing) {
      if (this.demoTimer) {
        window.clearInterval(this.demoTimer);
        this.demoTimer = null;
      }
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.analyser) return;

    // Dynamic synth song with quiet & loud sections so the user sees speed react to loudness!
    const bassLine = [110, 110, 130.81, 146.83, 98, 98, 130.81, 164.81];
    const leadLine = [440, 523.25, 659.25, 587.33, 523.25, 440, 392, 523.25];

    this.demoTimer = window.setInterval(() => {
      if (!this.demoPlaying || !this.ctx || !this.analyser) return;
      const now = this.ctx.currentTime;
      const barPhase = Math.floor(this.demoStep / 8) % 4;
      // Vary song loudness across bars (quiet verse -> loud chorus -> drop)
      const dynamicAmp = barPhase === 0 ? 0.1 : barPhase === 1 ? 0.24 : barPhase === 2 ? 0.42 : 0.16;

      // Kick / bass thump on even steps
      if (this.demoStep % 2 === 0) {
        const kick = this.ctx.createOscillator();
        const kickGain = this.ctx.createGain();
        kick.type = 'sine';
        kick.frequency.setValueAtTime(140, now);
        kick.frequency.exponentialRampToValueAtTime(42, now + 0.14);
        kickGain.gain.setValueAtTime(0.001, now);
        kickGain.gain.exponentialRampToValueAtTime(dynamicAmp * 0.9, now + 0.01);
        kickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
        kick.connect(kickGain);
        kickGain.connect(this.analyser);
        kick.start(now);
        kick.stop(now + 0.22);

        const bassFreq = bassLine[this.demoStep % bassLine.length];
        const bass = this.ctx.createOscillator();
        const bassGain = this.ctx.createGain();
        bass.type = 'sawtooth';
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 420 + dynamicAmp * 900;
        bass.frequency.setValueAtTime(bassFreq, now);
        bassGain.gain.setValueAtTime(0.001, now);
        bassGain.gain.exponentialRampToValueAtTime(dynamicAmp * 0.45, now + 0.02);
        bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        bass.connect(filter);
        filter.connect(bassGain);
        bassGain.connect(this.analyser);
        bass.start(now);
        bass.stop(now + 0.26);
      }

      // Synth lead melody
      const leadFreq = leadLine[this.demoStep % leadLine.length];
      const lead = this.ctx.createOscillator();
      const leadGain = this.ctx.createGain();
      lead.type = 'triangle';
      lead.frequency.setValueAtTime(leadFreq, now);
      leadGain.gain.setValueAtTime(0.001, now);
      leadGain.gain.exponentialRampToValueAtTime(dynamicAmp * 0.4, now + 0.015);
      leadGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
      lead.connect(leadGain);
      leadGain.connect(this.analyser);
      lead.start(now);
      lead.stop(now + 0.21);

      this.demoBeatPulse = dynamicAmp;
      this.demoStep += 1;
    }, 210);
  }

  /**
   * Sample real-time loudness (0..1) and 20 spectrum bins from Web Audio AnalyserNode.
   */
  sample(manualLoudness = null) {
    if (typeof manualLoudness === 'number') {
      const clamped = Math.max(0, Math.min(1, manualLoudness));
      this.loudness = clamped;
      for (let i = 0; i < 20; i++) {
        const wave = 0.5 + 0.5 * Math.sin(performance.now() * 0.008 + i * 0.45);
        this.spectrum[i] = clamped * (0.35 + wave * 0.65);
      }
      return { loudness: this.loudness, spectrum: this.spectrum };
    }

    if (!this.analyser || !this.freqData || !this.timeData) {
      this.loudness = 0;
      this.spectrum.fill(0);
      return { loudness: 0, spectrum: this.spectrum };
    }

    this.analyser.getByteFrequencyData(this.freqData);
    this.analyser.getByteTimeDomainData(this.timeData);

    // RMS loudness from time-domain waveform (0..1)
    let sumSq = 0;
    for (let i = 0; i < this.timeData.length; i++) {
      const v = (this.timeData[i] - 128) / 128;
      sumSq += v * v;
    }
    const rms = Math.sqrt(sumSq / this.timeData.length);
    this.loudness = Math.min(1, rms * 3.1);

    // Map lower/mid FFT bins into 20 visual equalizer bars
    const usableBins = Math.min(80, this.freqData.length);
    const step = Math.max(1, Math.floor(usableBins / 20));
    for (let i = 0; i < 20; i++) {
      let acc = 0;
      for (let j = 0; j < step; j++) {
        acc += this.freqData[i * step + j] || 0;
      }
      this.spectrum[i] = Math.min(1, acc / (step * 255));
    }

    return { loudness: this.loudness, spectrum: this.spectrum };
  }

  dispose() {
    this.setDemoSongPlaying(false);
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.analyser = null;
      this.masterGain = null;
    }
  }
}

/**
 * Create and mount the audio-reactive 3D Music Pulse tile inside any DOM element.
 */
export function createMusicPulse3DWidget(container, userOptions = {}) {
  if (!container) {
    throw new Error('createMusicPulse3DWidget requires a valid DOM container element.');
  }

  const options = {
    baseSpeed: 1.0,
    loudnessSensitivity: 1.0,
    background: '#0b0e14', // Pass 'transparent' to overlay on any songs app or game
    showStudioFloor: true,
    enableOrbit: true,
    enableSoundFeedback: true,
    masterVolume: 75,
    onLoudness: null,
    onClick: null,
    onContextLost: null,
    ...userOptions,
  };

  let baseSpeed = Math.max(0.2, Math.min(2.5, Number(options.baseSpeed) || 1.0));
  let sensitivity = Math.max(0.2, Math.min(2.5, Number(options.loudnessSensitivity) || 1.0));
  let manualLoudness = null;
  let smoothedLoudness = 0;
  let audioEnabled = Boolean(options.enableSoundFeedback);

  const engine = new SongLoudnessEngine();
  engine.setVolume(options.masterVolume / 100);

  const isSoftwareGl = detectSoftwareWebGL();
  const isTransparent = options.background === 'transparent';

  const scene = new THREE.Scene();
  if (!isTransparent) {
    const bgColor = new THREE.Color(options.background);
    scene.background = bgColor;
    scene.fog = new THREE.FogExp2(bgColor, 0.045);
  }

  const width = container.clientWidth || 540;
  const height = container.clientHeight || 480;
  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
  const DEFAULT_CAM_POS = new THREE.Vector3(-0.65, 0.25, 5.75);
  const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);
  camera.position.copy(DEFAULT_CAM_POS);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: isTransparent,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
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

  // Moody neon-obsidian studio lighting
  const hemiLight = new THREE.HemisphereLight(0x88ccff, 0x160d24, 0.75);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xe0f7ff, 1.5);
  keyLight.position.set(3.5, 4.8, 4.5);
  scene.add(keyLight);

  const cyanRim = new THREE.PointLight(0x00e5ff, 2.2, 10, 2);
  cyanRim.position.set(-2.6, 0.4, 1.8);
  scene.add(cyanRim);

  const magentaRim = new THREE.PointLight(0xf72585, 2.2, 10, 2);
  magentaRim.position.set(2.6, 0.2, 1.8);
  scene.add(magentaRim);

  const disposables = [];
  if (options.showStudioFloor && !isTransparent) {
    const floorGeo = new THREE.PlaneGeometry(36, 36);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x090c12,
      roughness: 0.35,
      metalness: 0.45,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.68;
    scene.add(floor);
    disposables.push(floorGeo, floorMat);

    const glowTex = createFloorGlowTexture();
    const glowGeo = new THREE.PlaneGeometry(4.2, 3.2);
    const glowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    });
    const floorGlow = new THREE.Mesh(glowGeo, glowMat);
    floorGlow.rotation.x = -Math.PI / 2;
    floorGlow.position.set(0, -1.66, 0);
    scene.add(floorGlow);
    disposables.push(glowTex, glowGeo, glowMat);
  }

  // Root Glass Tile Group (slightly angled like the uploaded image)
  const tileRoot = new THREE.Group();
  const REST_ROTATION = new THREE.Euler(-0.04, 0.24, 0.0);
  tileRoot.rotation.copy(REST_ROTATION);
  scene.add(tileRoot);

  const badgeGroup = new THREE.Group();
  tileRoot.add(badgeGroup);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const obsidianCoreTex = createObsidianCoreTexture(maxAniso);
  const ringHaloTex = createRingHaloTexture();
  const glassSheenTex = createGlassSheenTexture();
  const neonSpectrumTex = createNeonSpectrumTexture(maxAniso);
  const iridescentRimTex = createIridescentRimTexture(maxAniso);
  disposables.push(obsidianCoreTex, ringHaloTex, glassSheenTex, neonSpectrumTex, iridescentRimTex);

  // 1. Deep Glossy Obsidian Core Plate (opaque rich navy-black interior with subtle side glows)
  const coreShape = createRoundedSquareShape(2.68, 0.45);
  const coreGeo = new THREE.ExtrudeGeometry(coreShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 4,
    curveSegments: 24,
  });
  coreGeo.center();
  applyPlanarUVs(coreGeo, -1.38, 1.38, -1.38, 1.38);
  const coreMat = new THREE.MeshPhysicalMaterial({
    map: obsidianCoreTex,
    color: 0xffffff,
    metalness: 0.2,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 0.85,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.position.z = -0.02;
  badgeGroup.add(coreMesh);
  disposables.push(coreGeo, coreMat);

  // 2. Iridescent Rainbow Neon Inner Frame (Cyan -> Violet -> Coral -> Pink -> Mint)
  const rimFrameShape = createRoundedSquareRingShape(2.84, 2.66, 0.50, 0.45);
  const rimFrameGeo = new THREE.ExtrudeGeometry(rimFrameShape, {
    depth: 0.30,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 5,
    curveSegments: 24,
  });
  rimFrameGeo.center();
  applyPlanarUVs(rimFrameGeo, -1.45, 1.45, -1.45, 1.45);
  const rimFrameMat = new THREE.MeshStandardMaterial({
    map: iridescentRimTex,
    emissiveMap: iridescentRimTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 1.1,
    roughness: 0.18,
    metalness: 0.35,
  });
  const rimFrameMesh = new THREE.Mesh(rimFrameGeo, rimFrameMat);
  rimFrameMesh.position.z = 0.02;
  badgeGroup.add(rimFrameMesh);
  disposables.push(rimFrameGeo, rimFrameMat);

  // 3. Crystal-Clear Acrylic Bevel Outer Rim (perimeter only so interior colors stay bold & crisp)
  const glassBevelShape = createRoundedSquareRingShape(2.96, 2.74, 0.54, 0.47);
  const glassGeo = new THREE.ExtrudeGeometry(glassBevelShape, {
    depth: 0.38,
    bevelEnabled: true,
    bevelThickness: 0.055,
    bevelSize: 0.05,
    bevelSegments: 6,
    curveSegments: 24,
  });
  glassGeo.center();
  applyPlanarUVs(glassGeo, -1.53, 1.53, -1.53, 1.53);
  const glassMat = new THREE.MeshPhysicalMaterial({
    map: iridescentRimTex,
    color: 0xffffff,
    metalness: 0.08,
    roughness: 0.06,
    transparent: true,
    opacity: 0.36,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    iridescence: 0.85,
    iridescenceIOR: 1.33,
    depthWrite: false,
  });
  const glassMesh = new THREE.Mesh(glassGeo, glassMat);
  glassMesh.renderOrder = 5;
  badgeGroup.add(glassMesh);
  disposables.push(glassGeo, glassMat);

  // Subtle top-right diagonal acrylic glass reflection sheen across the front face
  const sheenGeo = new THREE.ShapeGeometry(createRoundedSquareShape(2.68, 0.45), 24);
  applyPlanarUVs(sheenGeo, -1.34, 1.34, -1.34, 1.34);
  const sheenMat = new THREE.MeshBasicMaterial({
    map: glassSheenTex,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0.85,
  });
  const sheenMesh = new THREE.Mesh(sheenGeo, sheenMat);
  sheenMesh.position.z = 0.16;
  sheenMesh.renderOrder = 4;
  badgeGroup.add(sheenMesh);
  disposables.push(sheenGeo, sheenMat);

  // 4. Radial Glow Aura + Two Concentric Neon Rings + Orbiting Spark Bead
  const haloGeo = new THREE.PlaneGeometry(2.15, 2.15);
  const haloMat = new THREE.MeshBasicMaterial({
    map: ringHaloTex,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0.82,
  });
  const ringHalo = new THREE.Mesh(haloGeo, haloMat);
  ringHalo.position.set(0, 0.16, 0.155);
  badgeGroup.add(ringHalo);
  disposables.push(haloGeo, haloMat);

  const innerRingGeo = new THREE.TorusGeometry(0.68, 0.024, 16, 72);
  applyPlanarUVs(innerRingGeo, -0.71, 0.71, -0.71, 0.71);
  const outerRingGeo = new THREE.TorusGeometry(0.84, 0.016, 16, 72);
  applyPlanarUVs(outerRingGeo, -0.86, 0.86, -0.86, 0.86);
  const ringMat = new THREE.MeshStandardMaterial({
    map: neonSpectrumTex,
    emissiveMap: neonSpectrumTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 1.25,
    roughness: 0.18,
    metalness: 0.28,
  });
  const innerRing = new THREE.Mesh(innerRingGeo, ringMat);
  innerRing.position.set(0, 0.16, 0.18);
  badgeGroup.add(innerRing);

  const outerRing = new THREE.Mesh(outerRingGeo, ringMat);
  outerRing.position.set(0, 0.16, 0.17);
  badgeGroup.add(outerRing);
  disposables.push(innerRingGeo, outerRingGeo, ringMat);

  const orbGeo = new THREE.SphereGeometry(0.058, 20, 20);
  const orbMat = new THREE.MeshBasicMaterial({ color: 0xf5d0fe });
  const orbitOrb = new THREE.Mesh(orbGeo, orbMat);
  orbitOrb.position.set(0.84, 0.16, 0.21);
  badgeGroup.add(orbitOrb);
  disposables.push(orbGeo, orbMat);

  // 5. Central 3D Glowing Double Eighth-Note (♫) Group (seamless Cyan-to-Magenta gradient)
  const noteGroup = new THREE.Group();
  noteGroup.position.set(-0.04, 0.18, 0.22);
  badgeGroup.add(noteGroup);

  const noteMat = new THREE.MeshPhysicalMaterial({
    map: neonSpectrumTex,
    emissiveMap: neonSpectrumTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 1.08,
    metalness: 0.28,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });

  // Note bridge (left stem + slanted beam + right stem)
  const bridgeShape = new THREE.Shape();
  bridgeShape.moveTo(-0.175, -0.20);
  bridgeShape.lineTo(-0.095, -0.20);
  bridgeShape.lineTo(-0.095, 0.22);
  bridgeShape.lineTo(0.265, 0.28);
  bridgeShape.lineTo(0.265, -0.25);
  bridgeShape.lineTo(0.345, -0.25);
  bridgeShape.lineTo(0.345, 0.42);
  bridgeShape.lineTo(-0.175, 0.35);
  bridgeShape.closePath();

  const bridgeGeo = new THREE.ExtrudeGeometry(bridgeShape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.022,
    bevelSegments: 4,
    curveSegments: 16,
  });
  bridgeGeo.center();
  applyPlanarUVs(bridgeGeo, -0.38, 0.38, -0.40, 0.44, 0.08, 0.08, 0);
  const bridgeMesh = new THREE.Mesh(bridgeGeo, noteMat);
  bridgeMesh.position.set(0.08, 0.08, 0);
  noteGroup.add(bridgeMesh);

  const headShape = new THREE.Shape();
  headShape.absellipse(0, 0, 0.14, 0.10, 0, Math.PI * 2, false, 0);

  const leftHeadGeo = new THREE.ExtrudeGeometry(headShape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.022,
    bevelSegments: 4,
    curveSegments: 20,
  });
  leftHeadGeo.center();
  applyPlanarUVs(leftHeadGeo, -0.38, 0.38, -0.40, 0.44, -0.22, -0.21, 0.35);

  const rightHeadGeo = leftHeadGeo.clone();
  applyPlanarUVs(rightHeadGeo, -0.38, 0.38, -0.40, 0.44, 0.22, -0.26, 0.35);

  const leftHead = new THREE.Mesh(leftHeadGeo, noteMat);
  leftHead.position.set(-0.22, -0.21, 0);
  leftHead.rotation.z = 0.35;
  noteGroup.add(leftHead);

  const rightHead = new THREE.Mesh(rightHeadGeo, noteMat);
  rightHead.position.set(0.22, -0.26, 0);
  rightHead.rotation.z = 0.35;
  noteGroup.add(rightHead);
  disposables.push(bridgeGeo, leftHeadGeo, rightHeadGeo, noteMat);

  // 6. Bottom 20-Bar Curved Equalizer Visualizer + Left/Right Side Spectrum Bars
  const eqBarGeo = new THREE.BoxGeometry(0.056, 1, 0.055);
  disposables.push(eqBarGeo);

  const eqColorStart = new THREE.Color(0x00e5ff);
  const eqColorMid = new THREE.Color(0x6366f1);
  const eqColorEnd = new THREE.Color(0xf72585);

  function gradientColorAt(t) {
    const c = new THREE.Color();
    if (t < 0.5) {
      c.lerpColors(eqColorStart, eqColorMid, t * 2);
    } else {
      c.lerpColors(eqColorMid, eqColorEnd, (t - 0.5) * 2);
    }
    return c;
  }

  const bottomBars = [];
  for (let i = 0; i < 20; i++) {
    const t = i / 19;
    const col = gradientColorAt(t);
    const mat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 0.9,
      roughness: 0.22,
      metalness: 0.3,
    });
    const bar = new THREE.Mesh(eqBarGeo, mat);
    const x = -0.95 + t * 1.9;
    const yCurve = -0.88 - Math.sin(t * Math.PI) * 0.04;
    bar.position.set(x, yCurve, 0.17);
    bar.scale.y = 0.16;
    bar.userData = { baseY: yCurve, idx: i };
    badgeGroup.add(bar);
    bottomBars.push(bar);
    disposables.push(mat);
  }

  // Left (7 cyan bars) & Right (7 magenta-violet bars) Side Spectrum Wings
  const sideBars = [];
  const sideHeights = [0.16, 0.28, 0.44, 0.62, 0.42, 0.26, 0.15];
  for (let side = 0; side < 2; side++) {
    const isLeft = side === 0;
    for (let i = 0; i < 7; i++) {
      const col = isLeft
        ? gradientColorAt(0.08 + (i / 6) * 0.22)
        : gradientColorAt(0.72 + (i / 6) * 0.25);
      const mat = new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.9,
        roughness: 0.22,
        metalness: 0.3,
      });
      const bar = new THREE.Mesh(eqBarGeo, mat);
      const x = isLeft ? -1.16 + i * 0.072 : 0.73 + i * 0.072;
      bar.position.set(x, 0.16, 0.16);
      bar.scale.set(0.68, sideHeights[i] * 0.45, 0.7);
      bar.userData = { baseHeight: sideHeights[i], idx: i, isLeft };
      badgeGroup.add(bar);
      sideBars.push(bar);
      disposables.push(mat);
    }
  }

  let controls = null;
  if (options.enableOrbit) {
    controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(DEFAULT_TARGET);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.4;
    controls.maxDistance = 10.5;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.78;
    controls.update();
  }

  let clickBurst = 0;
  let cameraTransitioning = false;
  const raycaster = new THREE.Raycaster();
  let pointerDownX = 0;
  let pointerDownY = 0;

  function onPointerDown(e) {
    pointerDownX = e.clientX;
    pointerDownY = e.clientY;
    if (cameraTransitioning) cameraTransitioning = false;
  }

  function onPointerUp(e) {
    if (Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) > 6) return;
    const rect = renderer.domElement.getBoundingClientRect();
    _vec2.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    _vec2.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(_vec2, camera);
    const hits = raycaster.intersectObject(badgeGroup, true);
    if (hits.length > 0) {
      clickBurst = 1.0;
      if (audioEnabled) {
        const notes = [329.63, 392.0, 440.0, 523.25, 587.33];
        engine.triggerNoteHit(notes[Math.floor(Math.random() * notes.length)], 0.28, 0.25);
      }
      options.onClick?.({ loudness: smoothedLoudness });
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
  let motionPhase = 0;
  let orbitAngle = 0;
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
    clickBurst = THREE.MathUtils.damp(clickBurst, 0, 6, dt);

    // Sample current song loudness (0..1) and 20 spectrum bins
    const { loudness, spectrum } = engine.sample(manualLoudness);
    const boostedLoudness = Math.min(1, loudness * sensitivity);
    smoothedLoudness = THREE.MathUtils.damp(smoothedLoudness, boostedLoudness, 14, dt);

    // CRITICAL FEATURE: Motion speed directly depends on song loudness!
    // Quiet/paused = calm gentle drift (0.28x); loud chorus = energetic motion (up to ~3.0x)
    const speedMultiplier = baseSpeed * (0.28 + smoothedLoudness * 2.65 + clickBurst * 0.9);
    motionPhase += dt * speedMultiplier;
    orbitAngle += dt * speedMultiplier * 1.45;

    // Report loudness & dynamic speed multiplier back to host app if requested
    options.onLoudness?.(smoothedLoudness, speedMultiplier);

    // Tile living levitation & beat sway driven by loudness-scaled phase
    tileRoot.position.y = 0.05 + Math.sin(motionPhase * 1.6) * (0.03 + smoothedLoudness * 0.09);
    tileRoot.rotation.x = REST_ROTATION.x + Math.sin(motionPhase * 1.1) * (0.02 + smoothedLoudness * 0.07);
    tileRoot.rotation.y = REST_ROTATION.y + Math.cos(motionPhase * 0.85) * (0.04 + smoothedLoudness * 0.11);
    tileRoot.rotation.z = Math.sin(motionPhase * 0.95) * (0.01 + smoothedLoudness * 0.045);

    const tileScale = 1 + smoothedLoudness * 0.04 + clickBurst * 0.03;
    _targetScale.set(tileScale, tileScale, 1);
    badgeGroup.scale.lerp(_targetScale, 1 - Math.exp(-14 * dt));

    // Orbiting glow bead & pulsing concentric rings
    orbitOrb.position.x = Math.cos(orbitAngle) * 0.84;
    orbitOrb.position.y = 0.16 + Math.sin(orbitAngle) * 0.84;
    const orbSize = 0.85 + smoothedLoudness * 0.85 + clickBurst * 0.5;
    orbitOrb.scale.setScalar(orbSize);

    const ringScale = 1 + smoothedLoudness * 0.075;
    innerRing.scale.setScalar(ringScale);
    outerRing.scale.setScalar(1 + smoothedLoudness * 0.1);
    ringHalo.scale.setScalar(1 + smoothedLoudness * 0.14 + clickBurst * 0.08);
    haloMat.opacity = 0.72 + smoothedLoudness * 0.28;
    ringMat.emissiveIntensity = 1.05 + smoothedLoudness * 1.35 + clickBurst * 0.7;
    rimFrameMat.emissiveIntensity = 0.95 + smoothedLoudness * 1.15;

    cyanRim.intensity = 2.0 + smoothedLoudness * 2.8;
    magentaRim.intensity = 2.0 + smoothedLoudness * 2.8;

    // Central 3D Music Note (♫) bounces, tilts, and glows to the beat
    const noteScale = 1 + smoothedLoudness * 0.16 + clickBurst * 0.12;
    _targetScale.set(noteScale, noteScale, 1 + smoothedLoudness * 0.22);
    noteGroup.scale.lerp(_targetScale, 1 - Math.exp(-16 * dt));
    noteGroup.position.z = 0.22 + smoothedLoudness * 0.12 + clickBurst * 0.08;
    noteGroup.rotation.z = Math.sin(motionPhase * 1.9) * (0.03 + smoothedLoudness * 0.12);
    noteGroup.rotation.y = Math.cos(motionPhase * 1.4) * (0.04 + smoothedLoudness * 0.16);
    noteMat.emissiveIntensity = 0.85 + smoothedLoudness * 1.2 + clickBurst * 0.6;

    // Animate 20 bottom equalizer bars from real FFT bins (or gentle idle pulse)
    bottomBars.forEach((bar, i) => {
      const binVal = spectrum[i] || 0;
      const idleWave = 0.08 + 0.04 * Math.sin(motionPhase * 2.0 + i * 0.45);
      const targetH = Math.max(0.08, idleWave + binVal * 0.44 * sensitivity);
      bar.scale.y = THREE.MathUtils.damp(bar.scale.y, targetH, 18, dt);
      bar.position.y = bar.userData.baseY + (bar.scale.y - 0.12) * 0.5;
      bar.material.emissiveIntensity = 0.65 + binVal * 1.45;
    });

    // Animate 14 side wing spectrum bars
    sideBars.forEach((bar) => {
      const { baseHeight, idx, isLeft } = bar.userData;
      const binIdx = isLeft ? idx * 2 : 19 - idx * 2;
      const binVal = spectrum[binIdx] || 0;
      const idle = 0.15 + 0.05 * Math.sin(motionPhase * 2.2 + idx * 0.6);
      const targetH = Math.max(0.1, baseHeight * (idle + binVal * 1.25 * sensitivity));
      bar.scale.y = THREE.MathUtils.damp(bar.scale.y, targetH, 16, dt);
      bar.material.emissiveIntensity = 0.65 + binVal * 1.4;
    });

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

  return {
    connectAudioElement: (audioEl) => engine.connectAudioElement(audioEl),
    connectAudioNode: (node) => engine.connectAudioNode(node),
    connectStream: (stream) => engine.connectStream(stream),
    setLoudness: (level01) => {
      manualLoudness = level01 === null ? null : Math.max(0, Math.min(1, Number(level01) || 0));
    },
    clearManualLoudness: () => {
      manualLoudness = null;
    },
    setDemoSongPlaying: (playing) => engine.setDemoSongPlaying(playing),
    setBaseSpeed: (nextSpeed) => {
      baseSpeed = Math.max(0.2, Math.min(2.5, Number(nextSpeed) || 1.0));
    },
    setSensitivity: (nextSensitivity) => {
      sensitivity = Math.max(0.2, Math.min(2.5, Number(nextSensitivity) || 1.0));
    },
    setMasterVolume: (percent) => engine.setVolume(percent / 100),
    setAudioEnabled: (enabled) => {
      audioEnabled = Boolean(enabled);
    },
    pulse: () => {
      clickBurst = 1.0;
    },
    resetCamera: () => {
      cameraTransitioning = true;
    },
    destroy: () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      domEl.removeEventListener('pointerdown', onPointerDown);
      domEl.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('webglcontextlost', onContextLost);
      domEl.removeEventListener('webglcontextrestored', onContextRestored);
      controls?.dispose();
      disposables.forEach((d) => d.dispose?.());
      engine.dispose();
      renderer.dispose();
      if (domEl.parentElement === container) {
        container.removeChild(domEl);
      }
    },
  };
}
