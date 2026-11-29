/** Supported desktop AI clients that drive Website Crafter in a repository. */
export const DESKTOP_CLIENTS = [
  { id: 'antigravity', label: 'Antigravity', install: 'Plugin / agent skills auto-load from repository skills' },
  { id: 'claude', label: 'Claude Code', install: 'claude plugin marketplace add SoulCraft-Org/website-crafter && claude plugin install website-crafter@website-crafter' },
  { id: 'opencode', label: 'OpenCode', install: 'Load AGENTS.md and plugin/skills/*/SKILL.md from workspace' },
  { id: 'goose', label: 'Goose', install: 'Point agent instructions to AGENTS.md and plugin/skills/' },
  { id: 'ollama', label: 'Ollama + Local', install: 'Pair open-weight coding model with templates/tests and hooks' },
];

/** Four playable quests mirroring Website Crafter's Quality, Speed, Consumption, and SEO/AEO setup. */
export const QUESTS = [
  {
    id: 'design',
    prong: 'Quality',
    title: 'Design Principles & DESIGN.md',
    pts: 25,
    starter: 'templates/design/DESIGN.md',
    summary: 'Set palette contrast (>= 4.5:1), typography scale, and anti-slop prose rules.',
    checks: ['DESIGN.md tokens populated', 'words.spec.ts passes with zero AI filler', 'Pause motion toggles every animation'],
  },
  {
    id: 'features',
    prong: 'Speed',
    title: 'Page Roles & 15 KB Islands',
    pts: 25,
    starter: 'templates/tests/budget.spec.ts',
    summary: 'Give each route one job and keep start-up JavaScript under 15 KB gzip.',
    checks: ['One primary signature move per route', 'Cumulative layout shift <= 0.1', 'Lazy dynamic import for 3D canvases'],
  },
  {
    id: 'media',
    prong: 'Consumption',
    title: 'Open-Weight 3D, Stills & Voice',
    pts: 25,
    starter: 'plugin/skills/prompt-meshy/SKILL.md',
    summary: 'Use FIBO 2.0/3.0, LTX-2.5, Fish Audio on HF Spaces plus decimated Meshy GLBs.',
    checks: ['GLB triangle budget <= 25k tris', 'Free ZeroGPU or flat-plan inference', 'CSP SHA-256 hashes replace unsafe-inline'],
  },
  {
    id: 'ship',
    prong: 'Compass',
    title: 'SEO, AEO & Cloudflare Edge',
    pts: 25,
    starter: 'templates/quality/README.md',
    summary: 'Wire semantic HTML, JSON-LD, same-origin assets, and staged Cloudflare previews.',
    checks: ['Zero external third-party tracker origins', 'AI & search crawler metadata complete', 'Quality, Speed, and Consumption CI active'],
  },
];

/** Default initial game state used by both client UI and stateless Worker API. */
export const INITIAL_STATE = {
  character: 'Webseidon',
  pronunciation: 'web-SY-dun',
  client: 'antigravity',
  activeQuests: ['design', 'features', 'media', 'ship'],
};

const ALL_IDS = new Set(QUESTS.map((q) => q.id));

/** Return a sorted array of active quest IDs after toggling one quest ID. */
export function toggleQuest(activeIds, questId) {
  if (!ALL_IDS.has(questId)) return [...activeIds];
  const next = new Set(activeIds);
  if (next.has(questId)) next.delete(questId);
  else next.add(questId);
  return QUESTS.filter((q) => next.has(q.id)).map((q) => q.id);
}

/** Compute total Site XP (0..100) and active Trident prongs for the selected quest IDs. */
export function computeScore(activeIds) {
  const active = new Set(activeIds);
  const completed = QUESTS.filter((q) => active.has(q.id));
  const xp = completed.reduce((sum, q) => sum + q.pts, 0);
  const prongs = completed.map((q) => q.prong);
  return { xp, maxXp: 100, count: completed.length, prongs };
}

/** Build a concrete copy-and-ship setup plan for the selected desktop client and quests. */
export function buildBlueprint({ client = 'antigravity', activeQuests = INITIAL_STATE.activeQuests } = {}) {
  const chosenClient = DESKTOP_CLIENTS.find((c) => c.id === client) ?? DESKTOP_CLIENTS[0];
  const active = new Set(activeQuests);
  const steps = QUESTS.filter((q) => active.has(q.id)).map((q) => ({
    id: q.id,
    title: q.title,
    starter: q.starter,
    checks: q.checks,
  }));
  return {
    companion: 'Webseidon (web-SY-dun)',
    client: chosenClient,
    siblings: {
      gitCrafter: 'GitHub repo, org, enterprise, and user setup engine (separate game)',
      computeCrafter: 'Open-weight models and free credits/resources engine (separate game)',
      cloudflareCrafter: 'Cloudflare infrastructure setup engine (separate game)',
    },
    score: computeScore(activeQuests),
    steps,
  };
}
