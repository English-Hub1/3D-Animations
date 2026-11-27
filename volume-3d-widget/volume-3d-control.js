import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/**
 * Reusable math scratch objects to avoid per-frame garbage collection.
 */
const _vec2 = new THREE.Vector2();
const _targetScale = new THREE.Vector3();
const _emissiveColor = new THREE.Color();

/**
 * Detect software WebGL rasterizers (SwiftShader, llvmpipe, etc.) so rendering cost
 * can adapt cleanly without changing scene geometry or interactivity.
 */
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

/**
 * Rounded square 2D shape centered at (0, 0).
 */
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

/**
 * Rounded-end concentric sound wave arc shape centered around origin (0, 0).
 */
function createWaveArcShape(innerRadius, outerRadius, startAngle, endAngle) {
  const shape = new THREE.Shape();
  const midRadius = (innerRadius + outerRadius) / 2;
  const capRadius = (outerRadius - innerRadius) / 2;

  const startCapCenterX = Math.cos(startAngle) * midRadius;
  const startCapCenterY = Math.sin(startAngle) * midRadius;
  const endCapCenterX = Math.cos(endAngle) * midRadius;
  const endCapCenterY = Math.sin(endAngle) * midRadius;

  shape.absarc(0, 0, outerRadius, startAngle, endAngle, false);
  shape.absarc(
    endCapCenterX,
    endCapCenterY,
    capRadius,
    endAngle,
    endAngle + Math.PI,
    false,
  );
  shape.absarc(0, 0, innerRadius, endAngle, startAngle, true);
  shape.absarc(
    startCapCenterX,
    startCapCenterY,
    capRadius,
    startAngle + Math.PI,
    startAngle,
    false,
  );

  return shape;
}

/**
 * Precision 3D speaker silhouette (driver box + angled horn mouth).
 */
function createSpeakerShape(scale = 1) {
  const s = scale;
  const shape = new THREE.Shape();

  // Rear driver body (left) flaring into front cone (right)
  shape.moveTo(-0.48 * s, -0.24 * s);
  shape.lineTo(-0.22 * s, -0.24 * s);
  shape.lineTo(0.22 * s, -0.56 * s);
  shape.quadraticCurveTo(0.3 * s, -0.6 * s, 0.3 * s, -0.48 * s);
  shape.lineTo(0.3 * s, 0.48 * s);
  shape.quadraticCurveTo(0.3 * s, 0.6 * s, 0.22 * s, 0.56 * s);
  shape.lineTo(-0.22 * s, 0.24 * s);
  shape.lineTo(-0.48 * s, 0.24 * s);
  shape.quadraticCurveTo(-0.56 * s, 0.24 * s, -0.56 * s, 0.14 * s);
  shape.lineTo(-0.56 * s, -0.14 * s);
  shape.quadraticCurveTo(-0.56 * s, -0.24 * s, -0.48 * s, -0.24 * s);

  return shape;
}

/**
 * Procedural micro-pebble bump/roughness map for the dark slate inner plate.
 */
function createPebbleTexture(maxAnisotropy) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#32373f';
  ctx.fillRect(0, 0, size, size);

  // Deterministic pseudo-random stipple so texture stays clean and repeatable
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 4800; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.6 + rand() * 1.3;
    const v = Math.floor(38 + rand() * 34);
    ctx.fillStyle = `rgb(${v}, ${v + 4}, ${v + 10})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 3);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;

  const bump = new THREE.CanvasTexture(canvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(3, 3);
  bump.colorSpace = THREE.NoColorSpace;
  bump.anisotropy = maxAnisotropy;

  return { map, bump };
}

/**
 * Procedural anodized cobalt-to-cyan gradient texture for the 3D speaker & arcs.
 */
function createCobaltCyanTexture(maxAnisotropy) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 256, 256, 0);
  grad.addColorStop(0.0, '#133a6b');
  grad.addColorStop(0.38, '#1d6ab5');
  grad.addColorStop(0.75, '#30b5eb');
  grad.addColorStop(1.0, '#74e8ff');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/**
 * Soft radial shadow plane beneath the floating tile.
 */
function createContactShadowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.06,
    size / 2,
    size / 2,
    size * 0.5,
  );
  grad.addColorStop(0, 'rgba(18, 24, 34, 0.42)');
  grad.addColorStop(0.55, 'rgba(18, 24, 34, 0.16)');
  grad.addColorStop(1, 'rgba(18, 24, 34, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Synthesize clean tactile feedback chime scaled by current volume percentage.
 */
class WebAudioFeedback {
  constructor() {
    this.ctx = null;
    this.testGain = null;
    this.testOscA = null;
    this.testOscB = null;
    this.isTestPlaying = false;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(volumePercent) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    const norm = Math.max(0, Math.min(1, volumePercent / 100));
    const freq = volumePercent === 0 ? 190 : 320 + norm * 360;
    const peakGain = volumePercent === 0 ? 0.04 : 0.03 + norm * 0.16;

    osc.type = volumePercent === 0 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(
      volumePercent === 0 ? 140 : freq * 1.12,
      now + 0.09,
    );

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  setTestAudio(enabled, volumePercent) {
    if (!enabled) {
      this.stopTestAudio();
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx) return;

    if (!this.isTestPlaying) {
      this.testGain = ctx.createGain();
      this.testOscA = ctx.createOscillator();
      this.testOscB = ctx.createOscillator();

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 950;

      this.testOscA.type = 'sine';
      this.testOscA.frequency.value = 220; // A3 warm pad fundamental
      this.testOscB.type = 'triangle';
      this.testOscB.frequency.value = 329.63; // E4 fifth interval

      this.testOscA.connect(filter);
      this.testOscB.connect(filter);
      filter.connect(this.testGain);
      this.testGain.connect(ctx.destination);

      this.testOscA.start();
      this.testOscB.start();
      this.isTestPlaying = true;
    }

    this.updateTestVolume(volumePercent);
  }

  updateTestVolume(volumePercent) {
    if (!this.isTestPlaying || !this.testGain || !this.ctx) return;
    const norm = Math.max(0, Math.min(1, volumePercent / 100));
    const target = norm * norm * 0.18;
    this.testGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.04);
  }

  stopTestAudio() {
    if (!this.isTestPlaying) return;
    try {
      this.testOscA?.stop();
      this.testOscB?.stop();
      this.testOscA?.disconnect();
      this.testOscB?.disconnect();
      this.testGain?.disconnect();
    } catch {
      // Ignore already stopped oscillators
    }
    this.testOscA = null;
    this.testOscB = null;
    this.testGain = null;
    this.isTestPlaying = false;
  }

  dispose() {
    this.stopTestAudio();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

/**
 * Create and mount the interactive 3D Volume Control inside any DOM element.
 */
export function createVolume3DWidget(container, userOptions = {}) {
  if (!container) {
    throw new Error('createVolume3DWidget requires a valid DOM container element.');
  }

  const options = {
    initialVolume: 70,
    step: 10,
    clickMode: 'smart', // 'smart' | 'step-up' | 'cycle'
    background: '#d7dce3', // Pass 'transparent' for HUD overlay in games
    showStudioFloor: true,
    enableOrbit: true,
    enableSoundFeedback: true,
    onChange: null,
    onHoverZone: null,
    onContextLost: null,
    ...userOptions,
  };

  let volume = Math.max(0, Math.min(100, Math.round(options.initialVolume)));
  let lastNonZeroVolume = volume > 0 ? volume : 70;
  let muted = volume === 0;
  let clickMode = options.clickMode;
  let soundEnabled = options.enableSoundFeedback;
  let hoveredZone = null;

  const audio = new WebAudioFeedback();
  const isSoftwareGl = detectSoftwareWebGL();
  const isTransparent = options.background === 'transparent';

  const scene = new THREE.Scene();
  if (!isTransparent) {
    const bgColor = new THREE.Color(options.background);
    scene.background = bgColor;
    scene.fog = new THREE.Fog(bgColor, 9.5, 22);
  }

  const width = container.clientWidth || 480;
  const height = container.clientHeight || 480;
  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
  const DEFAULT_CAM_POS = new THREE.Vector3(-0.3, 0.35, 5.8);
  const DEFAULT_TARGET = new THREE.Vector3(0, 0.05, 0);
  camera.position.copy(DEFAULT_CAM_POS);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: isTransparent,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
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

  // Balanced 3-point studio lighting
  const hemiLight = new THREE.HemisphereLight(0xf3f7ff, 0x8d95a3, 0.85);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff5e8, 1.85);
  keyLight.position.set(3.8, 5.2, 4.4);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    const d = 3.2;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x9be2ff, 1.05);
  rimLight.position.set(-4.2, 2.6, -3.6);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0xd9e4f5, 0.55);
  fillLight.position.set(-3.5, -1.8, 3.4);
  scene.add(fillLight);

  // Studio cyclorama floor & grid matching reference aesthetic
  const disposables = [];
  if (options.showStudioFloor && !isTransparent) {
    const floorGeo = new THREE.PlaneGeometry(36, 36);
    const floorMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(options.background).multiplyScalar(0.97),
      roughness: 0.92,
      metalness: 0.04,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.78;
    floor.receiveShadow = !isSoftwareGl;
    scene.add(floor);
    disposables.push(floorGeo, floorMat);

    const grid = new THREE.GridHelper(28, 28, 0xb2b9c4, 0xc3c9d3);
    grid.position.y = -1.76;
    if (Array.isArray(grid.material)) {
      grid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.35;
      });
    } else {
      grid.material.transparent = true;
      grid.material.opacity = 0.35;
    }
    scene.add(grid);

    const shadowTex = createContactShadowTexture();
    const shadowPlaneGeo = new THREE.PlaneGeometry(3.2, 2.6);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.52,
    });
    const contactShadow = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.set(0.05, -1.74, 0);
    scene.add(contactShadow);
    disposables.push(shadowTex, shadowPlaneGeo, shadowPlaneMat);
  }

  // Composite 3D Hardware Tile Group (angled like the uploaded render)
  const tileRoot = new THREE.Group();
  tileRoot.position.set(0, 0.08, 0);
  const REST_ROTATION = new THREE.Euler(-0.22, 0.34, 0.38);
  tileRoot.rotation.copy(REST_ROTATION);
  scene.add(tileRoot);

  const badgeGroup = new THREE.Group();
  tileRoot.add(badgeGroup);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const { map: pebbleMap, bump: pebbleBump } = createPebbleTexture(maxAniso);
  const cobaltTex = createCobaltCyanTexture(maxAniso);
  disposables.push(pebbleMap, pebbleBump, cobaltTex);

  // 1. Outer Brushed Aluminum Bezel
  const outerShape = createRoundedSquareShape(2.44, 0.42);
  const outerGeo = new THREE.ExtrudeGeometry(outerShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.075,
    bevelSegments: 6,
    curveSegments: 24,
  });
  outerGeo.center();

  const aluminumMat = new THREE.MeshPhysicalMaterial({
    color: 0xd0d6de,
    metalness: 0.92,
    roughness: 0.22,
    anisotropy: 0.75,
    clearcoat: 0.35,
    clearcoatRoughness: 0.2,
  });
  const outerMesh = new THREE.Mesh(outerGeo, aluminumMat);
  outerMesh.castShadow = !isSoftwareGl;
  outerMesh.receiveShadow = !isSoftwareGl;
  outerMesh.userData.zone = 'bezel';
  badgeGroup.add(outerMesh);
  disposables.push(outerGeo, aluminumMat);

  // 2. Inner Chamfer Lip / Dark Gasket Ring
  const lipShape = createRoundedSquareShape(2.14, 0.34);
  const lipGeo = new THREE.ExtrudeGeometry(lipShape, {
    depth: 0.18,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 4,
    curveSegments: 20,
  });
  lipGeo.center();
  const lipMat = new THREE.MeshStandardMaterial({
    color: 0x262b32,
    metalness: 0.45,
    roughness: 0.42,
  });
  const lipMesh = new THREE.Mesh(lipGeo, lipMat);
  lipMesh.position.z = 0.095;
  lipMesh.userData.zone = 'plate';
  badgeGroup.add(lipMesh);
  disposables.push(lipGeo, lipMat);

  // 3. Recessed Dark Slate Pebble Plate
  const plateShape = createRoundedSquareShape(2.04, 0.31);
  const plateGeo = new THREE.ExtrudeGeometry(plateShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 4,
    curveSegments: 20,
  });
  plateGeo.center();
  const plateMat = new THREE.MeshStandardMaterial({
    map: pebbleMap,
    bumpMap: pebbleBump,
    bumpScale: 0.015,
    roughness: 0.74,
    metalness: 0.14,
  });
  const plateMesh = new THREE.Mesh(plateGeo, plateMat);
  plateMesh.position.z = 0.135;
  plateMesh.receiveShadow = !isSoftwareGl;
  plateMesh.userData.zone = 'plate';
  badgeGroup.add(plateMesh);
  disposables.push(plateGeo, plateMat);

  // 4. Main Anodized Blue-Cyan 3D Speaker Icon
  const speakerShape = createSpeakerShape(0.84);
  const speakerGeo = new THREE.ExtrudeGeometry(speakerShape, {
    depth: 0.18,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 5,
    curveSegments: 16,
  });
  speakerGeo.center();
  const speakerMat = new THREE.MeshPhysicalMaterial({
    map: cobaltTex,
    color: 0xd9f4ff,
    metalness: 0.84,
    roughness: 0.17,
    clearcoat: 0.8,
    clearcoatRoughness: 0.14,
    emissive: new THREE.Color(0x0ea5e9),
    emissiveIntensity: 0.08,
  });
  const mainSpeaker = new THREE.Mesh(speakerGeo, speakerMat);
  mainSpeaker.position.set(-0.34, 0.11, 0.31);
  mainSpeaker.castShadow = !isSoftwareGl;
  mainSpeaker.userData.zone = 'speaker-up';
  badgeGroup.add(mainSpeaker);
  disposables.push(speakerGeo, speakerMat);

  // 5. Three Concentric 3D Extruded Sound Wave Arcs
  const arcConfigs = [
    { zone: 'arc-1', inner: 0.28, outer: 0.42, angle: 0.78, threshold: 1, target: 35 },
    { zone: 'arc-2', inner: 0.54, outer: 0.68, angle: 0.84, threshold: 36, target: 70 },
    { zone: 'arc-3', inner: 0.80, outer: 0.94, angle: 0.90, threshold: 71, target: 100 },
  ];

  const arcMeshes = arcConfigs.map((cfg) => {
    const arcShape = createWaveArcShape(cfg.inner, cfg.outer, -cfg.angle, cfg.angle);
    const arcGeo = new THREE.ExtrudeGeometry(arcShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.025,
      bevelSegments: 5,
      curveSegments: 28,
    });
    const arcMat = new THREE.MeshPhysicalMaterial({
      map: cobaltTex,
      color: 0xe0f7ff,
      metalness: 0.82,
      roughness: 0.16,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      emissive: new THREE.Color(0x22d3ee),
      emissiveIntensity: 0.2,
    });
    const arcMesh = new THREE.Mesh(arcGeo, arcMat);
    arcMesh.position.set(-0.14, 0.11, 0.22);
    arcMesh.castShadow = !isSoftwareGl;
    arcMesh.userData = { ...cfg };
    badgeGroup.add(arcMesh);
    disposables.push(arcGeo, arcMat);
    return arcMesh;
  });

  // 6. Miniature Steel-Blue Speaker Switch (bottom center-left, reduces volume)
  const miniGroup = new THREE.Group();
  miniGroup.position.set(-0.08, -0.58, 0.26);
  badgeGroup.add(miniGroup);

  const miniSpeakerShape = createSpeakerShape(0.32);
  const miniGeo = new THREE.ExtrudeGeometry(miniSpeakerShape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.02,
    bevelSegments: 4,
    curveSegments: 12,
  });
  miniGeo.center();
  const miniMat = new THREE.MeshPhysicalMaterial({
    color: 0x8ea6c2,
    metalness: 0.86,
    roughness: 0.22,
    clearcoat: 0.55,
    emissive: new THREE.Color(0x38bdf8),
    emissiveIntensity: 0.0,
  });
  const miniMesh = new THREE.Mesh(miniGeo, miniMat);
  miniMesh.castShadow = !isSoftwareGl;
  miniMesh.userData.zone = 'speaker-down';
  miniGroup.add(miniMesh);

  // Small acoustic dome cap on miniature speaker matching image detail
  const capGeo = new THREE.SphereGeometry(0.085, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2);
  const capMesh = new THREE.Mesh(capGeo, miniMat);
  capMesh.rotation.z = -Math.PI / 2;
  capMesh.position.set(0.11, 0, 0.0);
  capMesh.userData.zone = 'speaker-down';
  miniGroup.add(capMesh);
  disposables.push(miniGeo, capGeo, miniMat);

  // Raycast targets list
  const interactiveObjects = [
    mainSpeaker,
    miniMesh,
    capMesh,
    plateMesh,
    lipMesh,
    outerMesh,
    ...arcMeshes,
  ];

  // OrbitControls
  let controls = null;
  if (options.enableOrbit) {
    controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(DEFAULT_TARGET);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 10.5;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.78;
    controls.update();
  }

  // Spring kinematics state
  let tilePressZ = 0;
  let mainPressZ = 0;
  let miniPressZ = 0;
  let pulsePhase = 0;
  let cameraTransitioning = false;

  function applyVolume(nextVolume, source = 'api', playFeedback = true) {
    const clamped = Math.max(0, Math.min(100, Math.round(nextVolume)));
    volume = clamped;
    if (clamped > 0) {
      lastNonZeroVolume = clamped;
      muted = false;
    } else {
      muted = true;
    }

    audio.updateTestVolume(volume);
    if (playFeedback && soundEnabled) {
      audio.playTone(volume);
    }

    if (typeof options.onChange === 'function') {
      options.onChange(volume, { muted, source });
    }
  }

  function handleZoneClick(zone, intersectPoint, shiftKey = false) {
    tilePressZ = -0.09;

    if (shiftKey) {
      miniPressZ = -0.06;
      applyVolume(volume - options.step, 'shift-click');
      return;
    }

    if (clickMode === 'step-up') {
      mainPressZ = -0.06;
      const next = volume >= 100 ? 0 : volume + options.step;
      applyVolume(next, 'click-step');
      return;
    }

    if (clickMode === 'cycle') {
      mainPressZ = -0.06;
      const presets = [0, 35, 70, 100];
      const next = presets.find((p) => p > volume) ?? 0;
      applyVolume(next, 'click-cycle');
      return;
    }

    // Smart Zones (default)
    if (zone === 'speaker-up') {
      mainPressZ = -0.07;
      applyVolume(volume + options.step, 'main-speaker');
    } else if (zone === 'speaker-down') {
      miniPressZ = -0.07;
      applyVolume(volume - options.step, 'mini-speaker');
    } else if (zone === 'arc-1') {
      applyVolume(volume === 35 ? 0 : 35, 'arc-1');
    } else if (zone === 'arc-2') {
      applyVolume(volume === 70 ? 35 : 70, 'arc-2');
    } else if (zone === 'arc-3') {
      applyVolume(volume === 100 ? 70 : 100, 'arc-3');
    } else {
      // Clicking left half of plate/bezel lowers volume; right half raises volume
      const localPt = badgeGroup.worldToLocal(intersectPoint.clone());
      if (localPt.x < -0.1) {
        miniPressZ = -0.04;
        applyVolume(volume - options.step, 'plate-left');
      } else {
        mainPressZ = -0.04;
        applyVolume(volume + options.step, 'plate-right');
      }
    }
  }

  // Pointer & Wheel Interaction
  const raycaster = new THREE.Raycaster();
  let pointerDownX = 0;
  let pointerDownY = 0;
  let lastHoverCheck = 0;

  function updateRay(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    _vec2.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    _vec2.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(_vec2, camera);
    return raycaster.intersectObjects(interactiveObjects, false);
  }

  function onPointerDown(e) {
    pointerDownX = e.clientX;
    pointerDownY = e.clientY;
    if (controls && cameraTransitioning) {
      cameraTransitioning = false;
    }
  }

  function onPointerUp(e) {
    const dx = e.clientX - pointerDownX;
    const dy = e.clientY - pointerDownY;
    if (Math.hypot(dx, dy) > 6) return; // Ignore orbit drags

    const hits = updateRay(e.clientX, e.clientY);
    if (hits.length > 0) {
      const hit = hits[0];
      handleZoneClick(hit.object.userData.zone, hit.point, e.shiftKey);
    }
  }

  function onPointerMove(e) {
    const now = performance.now();
    if (now - lastHoverCheck < 45) return;
    lastHoverCheck = now;

    const hits = updateRay(e.clientX, e.clientY);
    const nextZone = hits.length > 0 ? hits[0].object.userData.zone : null;
    if (nextZone !== hoveredZone) {
      hoveredZone = nextZone;
      renderer.domElement.style.cursor = nextZone ? 'pointer' : 'grab';
      if (typeof options.onHoverZone === 'function') {
        options.onHoverZone(nextZone);
      }
    }
  }

  function onWheel(e) {
    // Allow wheel scrolling directly over the tile to nudge volume when Ctrl/Alt held or orbit disabled,
    // otherwise let OrbitControls zoom smoothly unless hovered directly over the tile center.
    const hits = updateRay(e.clientX, e.clientY);
    if (hits.length > 0 || !options.enableOrbit) {
      e.preventDefault();
      e.stopPropagation();
      const delta = e.deltaY < 0 ? 5 : -5;
      applyVolume(volume + delta, 'wheel', false);
    }
  }

  function onContextLost(e) {
    e.preventDefault();
    if (typeof options.onContextLost === 'function') {
      options.onContextLost(true);
    }
  }

  function onContextRestored() {
    if (typeof options.onContextLost === 'function') {
      options.onContextLost(false);
    }
  }

  const domEl = renderer.domElement;
  domEl.addEventListener('pointerdown', onPointerDown);
  domEl.addEventListener('pointerup', onPointerUp);
  domEl.addEventListener('pointermove', onPointerMove);
  domEl.addEventListener('wheel', onWheel, { passive: false });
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

  // Animation loop with software WebGL pacing
  const clock = new THREE.Clock();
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
    const elapsed = clock.getElapsedTime();

    // Subtle weightless studio levitation
    tileRoot.position.y = 0.08 + Math.sin(elapsed * 1.45) * 0.045;

    // Damped spring recoil on click
    tilePressZ = THREE.MathUtils.damp(tilePressZ, 0, 14, dt);
    mainPressZ = THREE.MathUtils.damp(mainPressZ, 0, 16, dt);
    miniPressZ = THREE.MathUtils.damp(miniPressZ, 0, 16, dt);

    badgeGroup.position.z = tilePressZ;
    mainSpeaker.position.z = 0.31 + mainPressZ;
    miniGroup.position.z = 0.26 + miniPressZ;

    // Subtle hover & active audio pulse
    const normVol = volume / 100;
    pulsePhase += dt * (2.2 + normVol * 4.5);

    const speakerHoverBoost = hoveredZone === 'speaker-up' ? 0.22 : 0;
    mainSpeaker.material.emissiveIntensity = THREE.MathUtils.damp(
      mainSpeaker.material.emissiveIntensity,
      0.04 + normVol * 0.25 + speakerHoverBoost,
      10,
      dt,
    );

    const miniHoverBoost = hoveredZone === 'speaker-down' ? 0.35 : 0;
    miniMesh.material.emissiveIntensity = THREE.MathUtils.damp(
      miniMesh.material.emissiveIntensity,
      miniHoverBoost,
      10,
      dt,
    );

    // Animate 3 sound wave arcs progressively by volume percentage
    arcMeshes.forEach((arc, idx) => {
      const { threshold, zone } = arc.userData;
      const tierMin = threshold - 1;
      const tierSpan = idx === 0 ? 35 : idx === 1 ? 35 : 29;
      const tierProgress = Math.max(0, Math.min(1, (volume - tierMin) / tierSpan));
      const isHovered = hoveredZone === zone;

      const waveRipple =
        volume > 0 && tierProgress > 0.05
          ? Math.sin(pulsePhase - idx * 0.85) * 0.03 * normVol
          : 0;

      const targetZ = 0.22 + (tierProgress > 0 ? 0.035 * tierProgress : -0.025) + waveRipple;
      arc.position.z = THREE.MathUtils.damp(arc.position.z, targetZ, 12, dt);

      const s = 0.94 + tierProgress * 0.06 + (isHovered ? 0.035 : 0);
      _targetScale.set(s, s, 1);
      arc.scale.lerp(_targetScale, 1 - Math.exp(-12 * dt));

      // Color & emissive transition: muted charcoal-blue when inactive -> luminous cyan when active
      const inactiveTint = 0x3b495e;
      const activeTint = idx === 0 ? 0x8ad8ff : idx === 1 ? 0xb5ebff : 0xe6fbff;
      _emissiveColor.setHex(tierProgress > 0 ? activeTint : inactiveTint);
      arc.material.color.lerp(_emissiveColor, 1 - Math.exp(-10 * dt));

      const targetEmissive =
        (tierProgress > 0 ? 0.14 + tierProgress * 0.36 : 0.0) + (isHovered ? 0.28 : 0);
      arc.material.emissiveIntensity = THREE.MathUtils.damp(
        arc.material.emissiveIntensity,
        targetEmissive,
        10,
        dt,
      );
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
    getVolume: () => volume,
    isMuted: () => muted,
    setVolume: (next, playFeedback = false) => applyVolume(next, 'external', playFeedback),
    increase: (amount = options.step) => applyVolume(volume + amount, 'api-up', true),
    decrease: (amount = options.step) => applyVolume(volume - amount, 'api-down', true),
    toggleMute: () => {
      if (volume > 0) {
        lastNonZeroVolume = volume;
        applyVolume(0, 'mute', true);
      } else {
        applyVolume(lastNonZeroVolume || 70, 'unmute', true);
      }
    },
    setClickMode: (mode) => {
      clickMode = mode;
    },
    setAudioEnabled: (enabled) => {
      soundEnabled = Boolean(enabled);
    },
    setTestLoopPlaying: (playing) => {
      audio.setTestAudio(playing, volume);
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
      domEl.removeEventListener('pointermove', onPointerMove);
      domEl.removeEventListener('wheel', onWheel);
      domEl.removeEventListener('webglcontextlost', onContextLost);
      domEl.removeEventListener('webglcontextrestored', onContextRestored);
      controls?.dispose();
      disposables.forEach((item) => item.dispose?.());
      audio.dispose();
      renderer.dispose();
      if (domEl.parentElement === container) {
        container.removeChild(domEl);
      }
    },
  };
}
