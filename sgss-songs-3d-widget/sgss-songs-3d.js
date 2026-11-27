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

/**
 * Rounded rectangle 2D shape centered at (0, 0).
 */
function createRoundedRectShape(width, height, radius) {
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw * 0.48, hh * 0.48);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

/**
 * Build a thick ribbon shape from an ordered 2D centerline polyline with rounded caps.
 */
function createThickStrokeShape(points, halfWidth) {
  const left = [];
  const right = [];
  const n = points.length;

  for (let i = 0; i < n; i++) {
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(n - 1, i + 1)];
    let tx = next.x - prev.x;
    let ty = next.y - prev.y;
    const len = Math.hypot(tx, ty) || 1;
    tx /= len;
    ty /= len;
    const nx = -ty;
    const ny = tx;
    left.push({ x: points[i].x + nx * halfWidth, y: points[i].y + ny * halfWidth });
    right.push({ x: points[i].x - nx * halfWidth, y: points[i].y - ny * halfWidth });
  }

  const shape = new THREE.Shape();
  shape.moveTo(left[0].x, left[0].y);
  for (let i = 1; i < n; i++) {
    shape.lineTo(left[i].x, left[i].y);
  }

  // Semicircular end cap at tail
  const endPt = points[n - 1];
  const endAngleL = Math.atan2(left[n - 1].y - endPt.y, left[n - 1].x - endPt.x);
  const endAngleR = Math.atan2(right[n - 1].y - endPt.y, right[n - 1].x - endPt.x);
  shape.absarc(endPt.x, endPt.y, halfWidth, endAngleL, endAngleR, true);

  for (let i = n - 2; i >= 0; i--) {
    shape.lineTo(right[i].x, right[i].y);
  }

  // Semicircular start cap at head
  const startPt = points[0];
  const startAngleR = Math.atan2(right[0].y - startPt.y, right[0].x - startPt.x);
  const startAngleL = Math.atan2(left[0].y - startPt.y, left[0].x - startPt.x);
  shape.absarc(startPt.x, startPt.y, halfWidth, startAngleR, startAngleL, true);

  return shape;
}

/**
 * Procedural 3D glyph shapes for S, G, O, N (zero external font JSON needed).
 */
function createLetterShape(char) {
  if (char === 'O') {
    const shape = new THREE.Shape();
    shape.absellipse(0, 0, 0.255, 0.33, 0, Math.PI * 2, false, 0);
    const hole = new THREE.Path();
    hole.absellipse(0, 0, 0.112, 0.185, 0, Math.PI * 2, true, 0);
    shape.holes.push(hole);
    return shape;
  }

  if (char === 'N') {
    const shape = new THREE.Shape();
    shape.moveTo(-0.23, -0.33);
    shape.lineTo(-0.105, -0.33);
    shape.lineTo(-0.105, 0.08);
    shape.lineTo(0.105, -0.33);
    shape.lineTo(0.23, -0.33);
    shape.lineTo(0.23, 0.33);
    shape.lineTo(0.105, 0.33);
    shape.lineTo(0.105, -0.08);
    shape.lineTo(-0.105, 0.33);
    shape.lineTo(-0.23, 0.33);
    shape.closePath();
    return shape;
  }

  if (char === 'G') {
    const rxO = 0.265;
    const ryO = 0.33;
    const rxI = 0.125;
    const ryI = 0.19;
    const aTop = 0.52;
    const aBottomRight = -0.12;
    const barTopY = 0.035;
    const barBotY = -0.085;
    const barLeftX = 0.01;
    const aInnerStart = Math.asin(barBotY / ryI); // negative angle on right inner wall

    const shape = new THREE.Shape();
    // Outer ellipse CCW from top-right opening to right side just below crossbar
    shape.absellipse(0, 0, rxO, ryO, aTop, Math.PI * 2 + aBottomRight, false, 0);
    // Crossbar outer right -> top-left -> bottom-left -> inner wall
    shape.lineTo(rxO * Math.cos(aBottomRight), barTopY);
    shape.lineTo(barLeftX, barTopY);
    shape.lineTo(barLeftX, barBotY);
    shape.lineTo(rxI * Math.cos(aInnerStart), barBotY);
    // Inner ellipse CW from bottom-right crossbar to top-right opening
    shape.absellipse(0, 0, rxI, ryI, aInnerStart, -Math.PI * 2 + aTop, true, 0);
    shape.closePath();
    return shape;
  }

  // 'S' via smooth centerline spline + thick rounded stroke
  const pts = [];
  const topSteps = 16;
  for (let i = 0; i <= topSteps; i++) {
    const t = i / topSteps;
    const a = 0.38 + t * (Math.PI - 0.38);
    pts.push({ x: Math.cos(a) * 0.17, y: 0.155 + Math.sin(a) * 0.108 });
  }

  // Smooth S-inflection from (-0.17, 0.155) down-right to (0.17, -0.155)
  const midSteps = 14;
  for (let i = 1; i < midSteps; i++) {
    const t = i / midSteps;
    const inv = 1 - t;
    const x =
      inv * inv * inv * -0.17 +
      3 * inv * inv * t * -0.17 +
      3 * inv * t * t * 0.17 +
      t * t * t * 0.17;
    const y =
      inv * inv * inv * 0.155 +
      3 * inv * inv * t * 0.03 +
      3 * inv * t * t * -0.03 +
      t * t * t * -0.155;
    pts.push({ x, y });
  }

  const botSteps = 16;
  for (let i = 0; i <= botSteps; i++) {
    const t = i / botSteps;
    const a = -t * (Math.PI + 0.38);
    pts.push({ x: Math.cos(a) * 0.17, y: -0.155 + Math.sin(a) * 0.108 });
  }

  return createThickStrokeShape(pts, 0.068);
}

function createPebbleTexture(maxAnisotropy) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#333942';
  ctx.fillRect(0, 0, size, size);

  let seed = 8713;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 5000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.6 + rand() * 1.25;
    const v = Math.floor(40 + rand() * 32);
    ctx.fillStyle = `rgb(${v}, ${v + 4}, ${v + 10})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3.5, 2.5);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;

  const bump = new THREE.CanvasTexture(canvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(3.5, 2.5);
  bump.colorSpace = THREE.NoColorSpace;
  bump.anisotropy = maxAnisotropy;

  return { map, bump };
}

function createCobaltCyanTexture(maxAnisotropy) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 256, 256, 0);
  grad.addColorStop(0.0, '#143f75');
  grad.addColorStop(0.35, '#1f70bd');
  grad.addColorStop(0.75, '#37bcef');
  grad.addColorStop(1.0, '#85ecff');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createContactShadowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size * 0.5,
  );
  grad.addColorStop(0, 'rgba(18, 24, 34, 0.44)');
  grad.addColorStop(0.55, 'rgba(18, 24, 34, 0.17)');
  grad.addColorStop(1, 'rgba(18, 24, 34, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Polyphonic Web Audio synthesizer for SGSS SONGS click notes and ambient groove.
 */
class SgssMusicFeedback {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.volume = 0.7;
    this.grooveTimer = null;
    this.grooveStep = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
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

  playNote(freq, duration = 0.26, gainPeak = 0.14) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(gainPeak, now + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playLetterChord(letterIndex = 0) {
    const pentatonic = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99];
    const root = pentatonic[letterIndex % pentatonic.length];
    this.playNote(root, 0.35, 0.14);
    this.playNote(root * 1.5, 0.32, 0.07);
  }

  setGroovePlaying(playing, onBeatCallback) {
    if (!playing) {
      if (this.grooveTimer) {
        window.clearInterval(this.grooveTimer);
        this.grooveTimer = null;
      }
      return;
    }

    this.ensureContext();
    if (this.grooveTimer) return;

    const pattern = [261.63, 329.63, 392.0, 523.25, 440.0, 392.0, 329.63, 293.66];
    this.grooveTimer = window.setInterval(() => {
      const freq = pattern[this.grooveStep % pattern.length];
      this.playNote(freq, 0.24, 0.11);
      onBeatCallback?.(this.grooveStep);
      this.grooveStep += 1;
    }, 280);
  }

  dispose() {
    this.setGroovePlaying(false);
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
    }
  }
}

/**
 * Create and mount the living, animated 3D SGSS SONGS hardware emblem.
 */
export function createSgssSongs3DWidget(container, userOptions = {}) {
  if (!container) {
    throw new Error('createSgssSongs3DWidget requires a valid DOM container element.');
  }

  const options = {
    motionMode: 'wave', // 'wave' | 'pulse' | 'orbit'
    speed: 1.0,
    background: '#d7dce3', // Pass 'transparent' for HUD overlay
    showStudioFloor: true,
    enableOrbit: true,
    enableSoundFeedback: true,
    masterVolume: 70, // 0 - 100
    onClick: null,
    onLetterClick: null,
    onContextLost: null,
    ...userOptions,
  };

  let motionMode = options.motionMode;
  let speed = options.speed;
  let soundEnabled = options.enableSoundFeedback;
  let hoveredLetterIdx = -1;

  const audio = new SgssMusicFeedback();
  audio.setVolume(options.masterVolume / 100);

  const isSoftwareGl = detectSoftwareWebGL();
  const isTransparent = options.background === 'transparent';

  const scene = new THREE.Scene();
  if (!isTransparent) {
    const bgColor = new THREE.Color(options.background);
    scene.background = bgColor;
    scene.fog = new THREE.Fog(bgColor, 10, 24);
  }

  const width = container.clientWidth || 520;
  const height = container.clientHeight || 420;
  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
  const DEFAULT_CAM_POS = new THREE.Vector3(-0.32, 0.35, 6.2);
  const DEFAULT_TARGET = new THREE.Vector3(0, 0.05, 0);
  camera.position.copy(DEFAULT_CAM_POS);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: isTransparent,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.14;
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

  // Studio 3-point lighting + animated accent rim light for living sheen
  const hemiLight = new THREE.HemisphereLight(0xf3f7ff, 0x8d95a3, 0.85);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff5e8, 1.85);
  keyLight.position.set(4.0, 5.4, 4.6);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    const d = 3.6;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x8ae2ff, 1.1);
  rimLight.position.set(-4.2, 2.8, -3.6);
  scene.add(rimLight);

  const sweepLight = new THREE.PointLight(0x5ce1ff, 1.1, 8, 2);
  sweepLight.position.set(0, 1.2, 2.6);
  scene.add(sweepLight);

  const disposables = [];
  if (options.showStudioFloor && !isTransparent) {
    const floorGeo = new THREE.PlaneGeometry(38, 38);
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

    const grid = new THREE.GridHelper(30, 30, 0xb2b9c4, 0xc3c9d3);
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
    const shadowGeo = new THREE.PlaneGeometry(4.0, 2.7);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.52,
    });
    const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.set(0.04, -1.74, 0);
    scene.add(contactShadow);
    disposables.push(shadowTex, shadowGeo, shadowMat);
  }

  // Root Emblem Group tilted like the uploaded render
  const tileRoot = new THREE.Group();
  tileRoot.position.set(0, 0.08, 0);
  const REST_ROTATION = new THREE.Euler(-0.18, -0.32, 0.14);
  tileRoot.rotation.copy(REST_ROTATION);
  scene.add(tileRoot);

  const badgeGroup = new THREE.Group();
  tileRoot.add(badgeGroup);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const { map: pebbleMap, bump: pebbleBump } = createPebbleTexture(maxAniso);
  const cobaltTex = createCobaltCyanTexture(maxAniso);
  disposables.push(pebbleMap, pebbleBump, cobaltTex);

  // 1. Outer Brushed Aluminum Rounded-Rectangle Bezel
  const outerShape = createRoundedRectShape(3.26, 2.24, 0.44);
  const outerGeo = new THREE.ExtrudeGeometry(outerShape, {
    depth: 0.25,
    bevelEnabled: true,
    bevelThickness: 0.085,
    bevelSize: 0.08,
    bevelSegments: 6,
    curveSegments: 24,
  });
  outerGeo.center();
  const aluminumMat = new THREE.MeshPhysicalMaterial({
    color: 0xd1d7df,
    metalness: 0.92,
    roughness: 0.22,
    anisotropy: 0.75,
    clearcoat: 0.35,
    clearcoatRoughness: 0.2,
  });
  const outerMesh = new THREE.Mesh(outerGeo, aluminumMat);
  outerMesh.castShadow = !isSoftwareGl;
  outerMesh.receiveShadow = !isSoftwareGl;
  badgeGroup.add(outerMesh);
  disposables.push(outerGeo, aluminumMat);

  // 2. Inner Chamfer Lip
  const lipShape = createRoundedRectShape(2.94, 1.94, 0.35);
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
  lipMesh.position.z = 0.098;
  badgeGroup.add(lipMesh);
  disposables.push(lipGeo, lipMat);

  // 3. Recessed Dark Pebble Plate
  const plateShape = createRoundedRectShape(2.84, 1.84, 0.32);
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
  plateMesh.position.z = 0.14;
  plateMesh.receiveShadow = !isSoftwareGl;
  badgeGroup.add(plateMesh);
  disposables.push(plateGeo, plateMat);

  // 4. Extruded 3D Letters: Row 1 "SGSS", Row 2 "SONGS"
  const glyphGeoCache = {};
  ['S', 'G', 'O', 'N'].forEach((ch) => {
    const shape = createLetterShape(ch);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.19,
      bevelEnabled: true,
      bevelThickness: 0.042,
      bevelSize: 0.032,
      bevelSegments: 6,
      curveSegments: 20,
    });
    geo.center();
    glyphGeoCache[ch] = geo;
    disposables.push(geo);
  });

  const letterSpecs = [
    // Top row: SGSS
    { char: 'S', x: -0.90, y: 0.41, row: 0, col: 0 },
    { char: 'G', x: -0.30, y: 0.41, row: 0, col: 1 },
    { char: 'S', x: 0.30, y: 0.41, row: 0, col: 2 },
    { char: 'S', x: 0.87, y: 0.41, row: 0, col: 3 },
    // Bottom row: SONGS
    { char: 'S', x: -1.06, y: -0.39, row: 1, col: 0 },
    { char: 'O', x: -0.53, y: -0.39, row: 1, col: 1 },
    { char: 'N', x: 0.00, y: -0.39, row: 1, col: 2 },
    { char: 'G', x: 0.54, y: -0.39, row: 1, col: 3 },
    { char: 'S', x: 1.07, y: -0.39, row: 1, col: 4 },
  ];

  const letterMeshes = letterSpecs.map((spec, index) => {
    const mat = new THREE.MeshPhysicalMaterial({
      map: cobaltTex,
      color: 0xdff5ff,
      metalness: 0.84,
      roughness: 0.16,
      clearcoat: 0.82,
      clearcoatRoughness: 0.12,
      emissive: new THREE.Color(0x0ea5e9),
      emissiveIntensity: 0.1,
    });
    const mesh = new THREE.Mesh(glyphGeoCache[spec.char], mat);
    mesh.position.set(spec.x, spec.y, 0.31);
    mesh.castShadow = !isSoftwareGl;
    mesh.userData = {
      ...spec,
      index,
      baseX: spec.x,
      baseY: spec.y,
      baseZ: 0.31,
      rippleOffset: 0,
      rippleVelocity: 0,
    };
    badgeGroup.add(mesh);
    disposables.push(mat);
    return mesh;
  });

  const interactiveObjects = [outerMesh, plateMesh, lipMesh, ...letterMeshes];

  let controls = null;
  if (options.enableOrbit) {
    controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(DEFAULT_TARGET);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.5;
    controls.maxDistance = 11.0;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.78;
    controls.update();
  }

  let tilePressZ = 0;
  let rippleOriginIndex = -1;
  let rippleTime = 99;
  let beatEnergy = 0;
  let cameraTransitioning = false;

  function triggerPulse(centerIndex = 4) {
    tilePressZ = -0.09;
    rippleOriginIndex = centerIndex;
    rippleTime = 0;
    beatEnergy = 1.0;
    if (soundEnabled) {
      audio.playLetterChord(centerIndex);
    }
    options.onClick?.({ letterIndex: centerIndex, char: letterMeshes[centerIndex]?.userData.char });
    if (centerIndex >= 0 && letterMeshes[centerIndex]) {
      options.onLetterClick?.(letterMeshes[centerIndex].userData.char, centerIndex);
    }
  }

  const raycaster = new THREE.Raycaster();
  let pointerDownX = 0;
  let pointerDownY = 0;
  let lastHoverCheck = 0;

  function raycastAt(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    _vec2.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    _vec2.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(_vec2, camera);
    return raycaster.intersectObjects(interactiveObjects, false);
  }

  function onPointerDown(e) {
    pointerDownX = e.clientX;
    pointerDownY = e.clientY;
    if (cameraTransitioning) cameraTransitioning = false;
  }

  function onPointerUp(e) {
    if (Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) > 6) return;
    const hits = raycastAt(e.clientX, e.clientY);
    if (hits.length > 0) {
      const hitObj = hits[0].object;
      const idx = typeof hitObj.userData?.index === 'number' ? hitObj.userData.index : 4;
      triggerPulse(idx);
    }
  }

  function onPointerMove(e) {
    const now = performance.now();
    if (now - lastHoverCheck < 45) return;
    lastHoverCheck = now;

    const hits = raycastAt(e.clientX, e.clientY);
    const nextIdx =
      hits.length > 0 && typeof hits[0].object.userData?.index === 'number'
        ? hits[0].object.userData.index
        : -1;
    hoveredLetterIdx = nextIdx;
    renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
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
  domEl.addEventListener('pointermove', onPointerMove);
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
    const elapsed = clock.getElapsedTime() * speed;
    rippleTime += dt;
    beatEnergy = THREE.MathUtils.damp(beatEnergy, 0, 5.5, dt);
    tilePressZ = THREE.MathUtils.damp(tilePressZ, 0, 12, dt);

    // Living emblem motion according to selected motionMode
    if (motionMode === 'pulse') {
      const hb =
        Math.pow(Math.max(0, Math.sin(elapsed * 3.1)), 6) * 0.55 +
        Math.pow(Math.max(0, Math.sin(elapsed * 3.1 - 0.55)), 8) * 0.35;
      tileRoot.position.y = 0.08 + Math.sin(elapsed * 1.4) * 0.04 + hb * 0.03;
      tileRoot.rotation.x = REST_ROTATION.x + Math.sin(elapsed * 1.1) * 0.04;
      tileRoot.rotation.y = REST_ROTATION.y + Math.cos(elapsed * 0.9) * 0.05;
      tileRoot.rotation.z = REST_ROTATION.z + Math.sin(elapsed * 0.8) * 0.025;
      const pulseScale = 1 + hb * 0.045 + beatEnergy * 0.03;
      _targetScale.set(pulseScale, pulseScale, 1);
      badgeGroup.scale.lerp(_targetScale, 1 - Math.exp(-14 * dt));
    } else if (motionMode === 'orbit') {
      tileRoot.position.y = 0.08 + Math.sin(elapsed * 1.7) * 0.08;
      tileRoot.position.x = Math.sin(elapsed * 0.85) * 0.07;
      tileRoot.rotation.x = REST_ROTATION.x + Math.sin(elapsed * 1.2) * 0.09;
      tileRoot.rotation.y = REST_ROTATION.y + Math.sin(elapsed * 0.75) * 0.16;
      tileRoot.rotation.z = REST_ROTATION.z + Math.cos(elapsed * 0.95) * 0.06;
      _targetScale.set(1 + beatEnergy * 0.03, 1 + beatEnergy * 0.03, 1);
      badgeGroup.scale.lerp(_targetScale, 1 - Math.exp(-10 * dt));
    } else {
      // 'wave' (default): graceful breathing float & gentle rhythmic sway
      tileRoot.position.y = 0.08 + Math.sin(elapsed * 1.65) * 0.06;
      tileRoot.position.x = 0;
      tileRoot.rotation.x = REST_ROTATION.x + Math.sin(elapsed * 1.15) * 0.045;
      tileRoot.rotation.y = REST_ROTATION.y + Math.cos(elapsed * 0.85) * 0.075;
      tileRoot.rotation.z = REST_ROTATION.z + Math.sin(elapsed * 0.95) * 0.03;
      _targetScale.set(1 + beatEnergy * 0.025, 1 + beatEnergy * 0.025, 1);
      badgeGroup.scale.lerp(_targetScale, 1 - Math.exp(-12 * dt));
    }

    badgeGroup.position.z = tilePressZ;

    // Sweeping cyan highlight light across the glossy 3D typography
    sweepLight.position.x = Math.sin(elapsed * 1.3) * 1.9;
    sweepLight.position.y = Math.cos(elapsed * 0.9) * 1.0 + 0.3;
    sweepLight.intensity = 1.05 + beatEnergy * 1.1;

    // Animate each of the 9 extruded letters individually so SGSS SONGS feels truly alive
    letterMeshes.forEach((mesh, idx) => {
      const { baseX, baseY, baseZ, row, col } = mesh.userData;
      const waveArg = elapsed * 3.2 - col * 0.65 - row * 0.9;

      let targetZ = baseZ;
      let targetY = baseY;
      let targetRotX = 0;
      let targetRotY = 0;
      let scaleBoost = 1;
      let emissiveTarget = 0.1;

      if (motionMode === 'wave') {
        const w = Math.sin(waveArg);
        targetZ += w * 0.045 + beatEnergy * 0.05;
        targetY += Math.cos(waveArg) * 0.018;
        targetRotX = Math.sin(waveArg) * 0.06;
        targetRotY = Math.cos(waveArg) * 0.07;
        emissiveTarget = 0.1 + Math.max(0, w) * 0.22;
      } else if (motionMode === 'pulse') {
        const beat = Math.pow(Math.max(0, Math.sin(elapsed * 3.1 - row * 0.25)), 6);
        targetZ += beat * 0.085 + beatEnergy * 0.05;
        scaleBoost = 1 + beat * 0.08;
        emissiveTarget = 0.1 + beat * 0.42;
      } else {
        const floatWave = Math.sin(elapsed * 2.2 + idx * 0.7);
        targetZ += floatWave * 0.04;
        targetRotY = Math.cos(elapsed * 1.8 + idx * 0.5) * 0.08;
        emissiveTarget = 0.12 + Math.max(0, floatWave) * 0.18;
      }

      // Click kinetic ripple radiating from clicked letter
      if (rippleOriginIndex >= 0 && rippleTime < 1.4) {
        const origin = letterMeshes[rippleOriginIndex].userData;
        const dist = Math.hypot(baseX - origin.baseX, baseY - origin.baseY);
        const waveFront = rippleTime * 3.6 - dist;
        if (waveFront > 0 && waveFront < Math.PI * 1.5) {
          const amp = Math.sin(waveFront) * Math.exp(-rippleTime * 2.4) * 0.14;
          targetZ += amp;
          emissiveTarget += Math.max(0, amp) * 2.2;
        }
      }

      if (hoveredLetterIdx === idx) {
        targetZ += 0.09;
        scaleBoost += 0.07;
        emissiveTarget += 0.35;
      }

      mesh.position.z = THREE.MathUtils.damp(mesh.position.z, targetZ, 14, dt);
      mesh.position.y = THREE.MathUtils.damp(mesh.position.y, targetY, 12, dt);
      mesh.rotation.x = THREE.MathUtils.damp(mesh.rotation.x, targetRotX, 12, dt);
      mesh.rotation.y = THREE.MathUtils.damp(mesh.rotation.y, targetRotY, 12, dt);
      _targetScale.set(scaleBoost, scaleBoost, 1 + (scaleBoost - 1) * 0.6);
      mesh.scale.lerp(_targetScale, 1 - Math.exp(-14 * dt));
      mesh.material.emissiveIntensity = THREE.MathUtils.damp(
        mesh.material.emissiveIntensity,
        emissiveTarget + beatEnergy * 0.25,
        12,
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
    setMotionMode: (mode) => {
      motionMode = mode;
    },
    setSpeed: (nextSpeed) => {
      speed = Math.max(0.2, Math.min(2.5, Number(nextSpeed) || 1));
    },
    setAudioEnabled: (enabled) => {
      soundEnabled = Boolean(enabled);
    },
    setMasterVolume: (percent) => {
      audio.setVolume(percent / 100);
    },
    setGroovePlaying: (playing) => {
      audio.setGroovePlaying(playing, (stepIdx) => {
        beatEnergy = 0.85;
        rippleOriginIndex = stepIdx % letterMeshes.length;
        rippleTime = 0;
      });
    },
    pulse: (letterIndex = 4) => {
      triggerPulse(letterIndex);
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
      domEl.removeEventListener('webglcontextlost', onContextLost);
      domEl.removeEventListener('webglcontextrestored', onContextRestored);
      controls?.dispose();
      disposables.forEach((d) => d.dispose?.());
      audio.dispose();
      renderer.dispose();
      if (domEl.parentElement === container) {
        container.removeChild(domEl);
      }
    },
  };
}
