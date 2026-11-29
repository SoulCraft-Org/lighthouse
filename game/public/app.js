import { DESKTOP_CLIENTS, INITIAL_STATE, QUESTS, buildBlueprint, computeScore, toggleQuest } from './quests.js';

const MODES = [
  { id: 'trident', label: 'Trident Core' },
  { id: 'quality', label: 'Quality Island' },
  { id: 'speed', label: 'Speed Wave' },
  { id: 'compass', label: 'SEO & AEO Compass' },
];

const POINTS = [
  [0, -1.4, 0], [0, 1.3, 0], [-0.8, -0.5, 0], [0.8, -0.5, 0],
  [-0.8, -1.25, 0], [0.8, -1.25, 0], [0, 0.25, 0.85], [0, 0.25, -0.85],
];

const EDGES = [
  [0, 1], [2, 3], [2, 4], [3, 5], [1, 6], [1, 7], [6, 3], [7, 2], [6, 2], [7, 3],
];

function readJsonChunk(buffer, view) {
  if (buffer.byteLength < 20) throw new Error('File too small for glTF binary');
  if (view.getUint32(0, true) !== 0x46546c67) throw new Error('Not a valid .glb binary');
  if (view.getUint32(16, true) !== 0x4e4f534a) throw new Error('Missing glTF JSON chunk');
  const jsonLen = view.getUint32(12, true);
  if (jsonLen > buffer.byteLength - 20) throw new Error('Corrupt glTF JSON chunk length');
  return JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 20, jsonLen)));
}

function primitiveTris(p, acc) {
  if (p.indices === undefined) return 0;
  const count = acc[p.indices]?.count;
  return Number.isFinite(count) && count > 0 ? Math.floor(count / 3) : 0;
}

function sumTriangles(gltf) {
  const acc = gltf.accessors ?? [];
  let tris = 0;
  for (const m of gltf.meshes ?? []) {
    for (const p of m.primitives ?? []) tris += primitiveTris(p, acc);
  }
  return tris;
}

/** Parse a glTF 2.0 binary header in-memory and report version, byte length, mesh count, and triangles. */
export function parseGlbHeader(buffer) {
  const view = new DataView(buffer);
  const gltf = readJsonChunk(buffer, view);
  return {
    version: view.getUint32(4, true),
    bytes: buffer.byteLength,
    meshes: (gltf.meshes ?? []).length,
    tris: sumTriangles(gltf),
  };
}

function projectPoint(pt, angle, w, h) {
  const [x, y, z] = pt;
  const ca = Math.cos(angle);
  const sa = Math.sin(angle);
  const rx = x * ca - z * sa;
  const rz = x * sa + z * ca;
  const scale = 74 / (3.1 - rz * 0.45);
  return [w / 2 + rx * scale, h / 2 + y * scale];
}

/** Render one wireframe frame of Webseidon's 3-prong Trident beacon on a 2D canvas. */
export function renderStageFrame(ctx, angle, theme) {
  const { width: w, height: h } = ctx.canvas;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = theme === 'vespers' ? '#9db8e3' : '#345c96';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(w / 2, h / 2 + 54, 108, 22, 0, 0, Math.PI * 2);
  ctx.stroke();

  const pts = POINTS.map((p) => projectPoint(p, angle, w, h));
  ctx.strokeStyle = theme === 'vespers' ? '#e8c25a' : '#836412';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (const [a, b] of EDGES) {
    ctx.moveTo(pts[a][0], pts[a][1]);
    ctx.lineTo(pts[b][0], pts[b][1]);
  }
  ctx.stroke();
}

function readInitialMotion() {
  try {
    const stored = localStorage.getItem('motion');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    return stored === 'paused' || (stored === null && reduce);
  } catch (err) {
    console.warn('Could not read motion preference from localStorage:', err);
    return false;
  }
}

function createModeButtons(state, syncAndDraw) {
  const box = document.getElementById('modeButtons');
  for (const m of MODES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.mode = m.id;
    btn.className = 'btn';
    btn.textContent = m.label;
    btn.onclick = () => { state.mode = m.id; state.angle += 0.45; syncAndDraw(); };
    box.appendChild(btn);
  }
}

function createQuestButtons(state, syncUi) {
  const box = document.getElementById('questList');
  for (const q of QUESTS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.q = q.id;
    btn.className = 'quest-btn';

    const row = document.createElement('div');
    row.className = 'quest-title';
    const titleSpan = document.createElement('span');
    titleSpan.dataset.role = 'title';
    const ptsSpan = document.createElement('span');
    ptsSpan.textContent = `${q.prong} +${q.pts}`;
    row.append(titleSpan, ptsSpan);

    const sub = document.createElement('div');
    sub.className = 'muted';
    sub.textContent = q.summary;

    btn.append(row, sub);
    btn.onclick = () => { state.activeQuests = toggleQuest(state.activeQuests, q.id); syncUi(); };
    box.appendChild(btn);
  }
}

function syncProngMeters(active) {
  const box = document.getElementById('prongMeters');
  if (!box) return;
  box.replaceChildren();
  for (const q of QUESTS) {
    const on = active.has(q.id);
    const card = document.createElement('div');
    card.className = 'prong-meter';
    const head = document.createElement('div');
    head.className = 'prong-head';
    const name = document.createElement('span');
    name.textContent = q.prong;
    const val = document.createElement('span');
    val.className = 'mono';
    val.textContent = on ? `${q.pts}/${q.pts}` : `0/${q.pts}`;
    head.append(name, val);
    const track = document.createElement('div');
    track.className = 'prong-track';
    const fill = document.createElement('div');
    fill.className = 'prong-fill';
    fill.style.width = on ? '100%' : '8%';
    track.appendChild(fill);
    card.append(head, track);
    box.appendChild(card);
  }
}

function syncUiState(state) {
  const score = computeScore(state.activeQuests);
  const active = new Set(state.activeQuests);
  document.getElementById('xpBadge').textContent = `Site XP: ${score.xp} / ${score.maxXp}`;
  document.querySelectorAll('#modeButtons [data-mode]').forEach((b) => {
    b.classList.toggle('active', b.dataset.mode === state.mode);
  });
  document.querySelectorAll('#questList [data-q]').forEach((b) => {
    const q = QUESTS.find((item) => item.id === b.dataset.q);
    const on = active.has(q.id);
    b.classList.toggle('active', on);
    b.querySelector('[data-role="title"]').textContent = `${on ? '[Ready]' : '[Pending]'} ${q.title}`;
  });
  syncProngMeters(active);
  document.getElementById('blueprintOut').textContent = JSON.stringify(buildBlueprint(state), null, 2);
}

function populateClients(state, syncUi) {
  const sel = document.getElementById('clientSelect');
  for (const c of DESKTOP_CLIENTS) {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = c.label;
    sel.appendChild(opt);
  }
  sel.onchange = () => { state.client = sel.value; syncUi(); };
}

function wireGlbInput(state, loadBuffer) {
  const input = document.getElementById('glbInput');
  const out = document.getElementById('glbStatus');
  input.onchange = async () => {
    const file = input.files?.[0];
    if (!file) return;
    try {
      const buf = await file.arrayBuffer();
      const info = parseGlbHeader(buf);
      await loadBuffer(buf, file.name, info);
    } catch (err) {
      console.error('Failed to inspect dropped GLB file:', err);
      out.textContent = err.message;
    }
  };
}

function wirePointerOrbit(canvas, state, drawOnce) {
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  canvas.onpointerdown = (ev) => {
    dragging = true;
    lastX = ev.clientX;
    lastY = ev.clientY;
    canvas.setPointerCapture?.(ev.pointerId);
  };
  canvas.onpointermove = (ev) => {
    if (!dragging) return;
    state.angle += (ev.clientX - lastX) * 0.012;
    state.pitch = Math.max(-0.85, Math.min(0.85, state.pitch + (ev.clientY - lastY) * 0.01));
    lastX = ev.clientX;
    lastY = ev.clientY;
    drawOnce();
  };
  const stopDrag = () => { dragging = false; };
  canvas.onpointerup = stopDrag;
  canvas.onpointercancel = stopDrag;
}

function makeMotionController(state, drawOnce) {
  let rafId = 0;
  const tick = () => {
    if (state.paused) { rafId = 0; return; }
    state.angle += 0.014;
    drawOnce();
    rafId = requestAnimationFrame(tick);
  };
  const start = () => { if (!state.paused && !rafId) rafId = requestAnimationFrame(tick); };
  const stop = () => { if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } };
  return { start, stop };
}

function wireMotionToggle(state, motion, drawOnce) {
  const btn = document.getElementById('motionToggle');
  const sync = () => {
    document.documentElement.dataset.motion = state.paused ? 'paused' : 'live';
    btn.setAttribute('aria-pressed', String(state.paused));
    if (state.paused) { motion.stop(); drawOnce(); } else motion.start();
  };
  btn.onclick = () => {
    state.paused = !state.paused;
    try {
      localStorage.setItem('motion', state.paused ? 'paused' : 'live');
    } catch (err) {
      console.warn('Could not persist motion preference to localStorage:', err);
    }
    sync();
  };
  sync();
}

/** Boot Webseidon quest UI, motion toggle, theme toggle, lazy WebGL GLB stage, and inspector. */
export function startGame() {
  const state = {
    theme: 'light', paused: readInitialMotion(), angle: 0.35, pitch: -0.14,
    mode: MODES[0].id, client: INITIAL_STATE.client, activeQuests: [...INITIAL_STATE.activeQuests],
  };
  const glCanvas = document.getElementById('stageCanvas');
  const fallbackCanvas = document.getElementById('stage2dCanvas');
  const glbOut = document.getElementById('glbStatus');
  let renderer = null;
  let fallback2d = null;
  let failed = false;

  const drawOnce = () => {
    if (renderer) {
      renderer.render(state.angle, state.pitch);
      return;
    }
    if (!failed) return;
    glCanvas.hidden = true;
    fallbackCanvas.hidden = false;
    fallback2d ??= fallbackCanvas.getContext('2d');
    if (fallback2d) renderStageFrame(fallback2d, state.angle, state.theme);
  };

  async function loadGlbBuffer(buffer, label, headerInfo) {
    const { createGlbRenderer } = await import('./glb-viewer.js');
    const next = await createGlbRenderer(glCanvas, buffer);
    renderer?.dispose();
    renderer = next;
    failed = false;
    glCanvas.hidden = false;
    fallbackCanvas.hidden = true;
    const info = headerInfo ?? { version: next.scene.version, tris: next.scene.tris, meshes: next.scene.meshes, bytes: next.scene.bytes };
    glbOut.textContent = `Loaded ${label} (glTF v${info.version}): ${info.tris} tris, ${info.meshes} mesh, ${info.bytes} bytes.`;
    drawOnce();
  }

  const syncUi = () => syncUiState(state);
  const motion = makeMotionController(state, drawOnce);

  createModeButtons(state, () => { syncUi(); drawOnce(); });
  createQuestButtons(state, syncUi);
  populateClients(state, syncUi);
  wirePointerOrbit(glCanvas, state, drawOnce);
  wirePointerOrbit(fallbackCanvas, state, drawOnce);
  wireGlbInput(state, loadGlbBuffer);
  document.getElementById('copyBtn').onclick = () => navigator.clipboard?.writeText(document.getElementById('blueprintOut').textContent);
  document.getElementById('themeToggle').onclick = () => {
    state.theme = state.theme === 'light' ? 'vespers' : 'light';
    document.documentElement.dataset.theme = state.theme;
    drawOnce();
  };
  syncUi();
  wireMotionToggle(state, motion, drawOnce);

  fetch('/assets/webseidon.glb')
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status} loading /assets/webseidon.glb`);
      return res.arrayBuffer();
    })
    .then((buf) => loadGlbBuffer(buf, 'webseidon.glb'))
    .catch((err) => {
      failed = true;
      console.error('3D stage initialization failed:', err);
      glbOut.textContent = `2D fallback active (${err.message}). Drop a .glb file to inspect.`;
      drawOnce();
    });
}

if (typeof document !== 'undefined') startGame();
