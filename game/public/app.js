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

/** Parse a glTF 2.0 binary header in-memory and report version, byte length, mesh count, and triangles. */
export function parseGlbHeader(buffer) {
  if (buffer.byteLength < 20) throw new Error('File too small for glTF binary');
  const view = new DataView(buffer);
  if (view.getUint32(0, true) !== 0x46546c67) throw new Error('Not a valid .glb binary');
  const version = view.getUint32(4, true);
  const jsonLen = view.getUint32(12, true);
  const text = new TextDecoder().decode(new Uint8Array(buffer, 20, jsonLen));
  const gltf = JSON.parse(text);
  const tris = sumTriangles(gltf);
  return { version, bytes: buffer.byteLength, meshes: (gltf.meshes ?? []).length, tris };
}

function sumTriangles(gltf) {
  const acc = gltf.accessors ?? [];
  let tris = 0;
  for (const m of gltf.meshes ?? []) {
    for (const p of m.primitives ?? []) {
      if (p.indices !== undefined && acc[p.indices]) tris += Math.floor(acc[p.indices].count / 3);
    }
  }
  return tris;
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
  } catch {
    return false;
  }
}

/** Boot Webseidon quest UI, motion toggle, theme toggle, GLB inspector, and 3D Trident stage. */
export function startGame() {
  const state = {
    theme: 'light',
    paused: readInitialMotion(),
    angle: 0,
    mode: MODES[0].id,
    client: INITIAL_STATE.client,
    activeQuests: [...INITIAL_STATE.activeQuests],
  };

  const renderUi = () => {
    const score = computeScore(state.activeQuests);
    document.getElementById('xpBadge').textContent = `Site XP: ${score.xp} / ${score.maxXp}`;
    renderModes(state, renderUi);
    renderQuests(state, renderUi);
    document.getElementById('blueprintOut').textContent = JSON.stringify(buildBlueprint(state), null, 2);
  };

  wireControls(state, renderUi);
  renderUi();
  animateCanvas(state);
}

function renderModes(state, onChange) {
  const box = document.getElementById('modeButtons');
  box.innerHTML = MODES.map((m) => `<button type="button" data-mode="${m.id}" class="btn ${m.id === state.mode ? 'active' : ''}">${m.label}</button>`).join('');
  box.querySelectorAll('[data-mode]').forEach((b) => {
    b.onclick = () => { state.mode = b.dataset.mode; state.angle += 0.45; onChange(); };
  });
}

function renderQuests(state, onChange) {
  const active = new Set(state.activeQuests);
  const box = document.getElementById('questList');
  box.innerHTML = QUESTS.map((q) => {
    const on = active.has(q.id);
    return `<button type="button" data-q="${q.id}" class="quest-btn ${on ? 'active' : ''}">
      <div class="quest-title"><span>${on ? '[Ready]' : '[Pending]'} ${q.title}</span><span>${q.prong} +${q.pts}</span></div>
      <div class="muted">${q.summary}</div>
    </button>`;
  }).join('');
  box.querySelectorAll('[data-q]').forEach((b) => {
    b.onclick = () => { state.activeQuests = toggleQuest(state.activeQuests, b.dataset.q); onChange(); };
  });
}

function wireControls(state, onChange) {
  const sel = document.getElementById('clientSelect');
  sel.innerHTML = DESKTOP_CLIENTS.map((c) => `<option value="${c.id}">${c.label}</option>`).join('');
  sel.onchange = () => { state.client = sel.value; onChange(); };
  wireMotion(state);
  wireTheme(state);
  wireGlbInput();
  document.getElementById('copyBtn').onclick = () => navigator.clipboard?.writeText(document.getElementById('blueprintOut').textContent);
}

function wireMotion(state) {
  const btn = document.getElementById('motionToggle');
  const sync = () => {
    document.documentElement.dataset.motion = state.paused ? 'paused' : 'live';
    btn.setAttribute('aria-pressed', String(state.paused));
  };
  sync();
  btn.onclick = () => {
    state.paused = !state.paused;
    try { localStorage.setItem('motion', state.paused ? 'paused' : 'live'); } catch {}
    sync();
  };
}

function wireTheme(state) {
  document.getElementById('themeToggle').onclick = () => {
    state.theme = state.theme === 'light' ? 'vespers' : 'light';
    document.documentElement.dataset.theme = state.theme;
  };
}

function wireGlbInput() {
  const input = document.getElementById('glbInput');
  const out = document.getElementById('glbStatus');
  input.onchange = async () => {
    const file = input.files?.[0];
    if (!file) return;
    try {
      const info = parseGlbHeader(await file.arrayBuffer());
      out.textContent = `Loaded glTF v${info.version}: ${info.tris} tris, ${info.meshes} mesh, ${info.bytes} bytes.`;
    } catch (err) {
      out.textContent = err.message;
    }
  };
}

function animateCanvas(state) {
  const ctx = document.getElementById('stageCanvas').getContext('2d');
  const step = () => {
    if (!state.paused) state.angle += 0.018;
    renderStageFrame(ctx, state.angle, state.theme);
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

if (typeof document !== 'undefined') startGame();
