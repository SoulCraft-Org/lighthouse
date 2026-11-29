import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { parseGlbHeader } from '../game/public/app.js';
import { parseGlbScene } from '../game/public/glb-viewer.js';
import { INITIAL_STATE, QUESTS, buildBlueprint, computeScore, toggleQuest } from '../game/public/quests.js';
import worker from '../game/src/worker.js';
import { ROOT } from './lib.mjs';

test('quests scoring and blueprint track all four prongs', () => {
  assert.equal(QUESTS.length, 4);
  assert.equal(computeScore(INITIAL_STATE.activeQuests).xp, 100);
  const toggled = toggleQuest(INITIAL_STATE.activeQuests, 'design');
  assert.equal(toggled.length, 3);
  assert.equal(computeScore(toggled).xp, 75);
  const plan = buildBlueprint({ client: 'claude', activeQuests: toggled });
  assert.equal(plan.client.id, 'claude');
  assert.equal(plan.steps.length, 3);
  assert.ok(plan.siblings.gitCrafter.includes('GitHub'));
});

test('worker serves health, quests, blueprint, and strict CSP asset headers', async () => {
  const health = await worker.fetch(new Request('https://example.org/api/health'));
  assert.equal(health.status, 200);
  const hJson = await health.json();
  assert.equal(hJson.character, 'Webseidon');
  assert.match(health.headers.get('content-security-policy'), /script-src 'self'/);

  const bp = await worker.fetch(new Request('https://example.org/api/blueprint', {
    method: 'POST',
    body: JSON.stringify({ client: 'opencode', activeQuests: ['design', 'ship'] }),
  }));
  assert.equal(bp.status, 200);
  assert.equal((await bp.json()).score.xp, 50);

  const asset = await worker.fetch(new Request('https://example.org/'), {
    ASSETS: { fetch: async () => new Response('<html></html>', { headers: { 'content-type': 'text/html' } }) },
  });
  assert.equal(asset.headers.get('x-content-type-options'), 'nosniff');
  assert.match(asset.headers.get('content-security-policy'), /frame-ancestors 'none'/);
});

test('wrangler config and static HTML satisfy observability, origin, motion, and word rules', () => {
  const cfg = JSON.parse(readFileSync(join(ROOT, 'game/wrangler.jsonc'), 'utf8'));
  assert.equal(cfg.name, 'webseidon-game');
  assert.equal(cfg.assets.run_worker_first, true);
  assert.equal(cfg.observability.traces.enabled, true);
  assert.equal(cfg.account_id, undefined);

  const html = readFileSync(join(ROOT, 'game/public/index.html'), 'utf8');
  assert.ok(html.includes('Pause motion'));
  assert.ok(html.includes('<code>webseidon.glb</code>'));
  assert.ok(html.includes('/assets/webseidon-icon.png'));
  assert.ok(html.includes('id="prongMeters"'));
  assert.doesNotMatch(html, /`/);
  assert.doesNotMatch(html, /https?:\/\//i);
  assert.doesNotMatch(html, /[–—]/);
});

test('parseGlbHeader inspects valid glTF binaries and rejects corrupt headers', () => {
  const json = Buffer.from(JSON.stringify({ meshes: [{ primitives: [{ indices: 0 }] }], accessors: [{ count: 9 }] }));
  const buf = new ArrayBuffer(20 + json.length);
  const view = new DataView(buf);
  view.setUint32(0, 0x46546c67, true);
  view.setUint32(4, 2, true);
  view.setUint32(8, buf.byteLength, true);
  view.setUint32(12, json.length, true);
  view.setUint32(16, 0x4e4f534a, true);
  new Uint8Array(buf, 20).set(json);
  const info = parseGlbHeader(buf);
  assert.deepEqual(info, { version: 2, bytes: buf.byteLength, meshes: 1, tris: 3 });

  view.setUint32(16, 0x12345678, true);
  assert.throws(() => parseGlbHeader(buf), /Missing glTF JSON chunk/);
  view.setUint32(16, 0x4e4f534a, true);
  view.setUint32(12, 99999, true);
  assert.throws(() => parseGlbHeader(buf), /Corrupt glTF JSON chunk length/);
});

test('bundled webseidon.glb stays under budget and parses full 3D scene and baseColor texture', () => {
  const raw = readFileSync(join(ROOT, 'game/public/assets/webseidon.glb'));
  assert.ok(raw.byteLength < 1_500_000, `webseidon.glb too large: ${raw.byteLength} bytes`);
  const buf = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
  const scene = parseGlbScene(buf);
  assert.equal(scene.version, 2);
  assert.equal(scene.meshes, 1);
  assert.equal(scene.tris, 15918);
  assert.ok(scene.tris <= 25000);
  assert.equal(scene.positions.length, 12424 * 3);
  assert.equal(scene.indices.length, 47754);
  assert.equal(scene.baseColorMime, 'image/jpeg');
  assert.ok(scene.baseColorBytes && scene.baseColorBytes.byteLength > 10_000);
});

test('parseGlbScene rejects negative offsets, NaN counts, and out-of-bounds images', () => {
  const makeGlb = (gltfObj, binSize = 16) => {
    const jsonRaw = Buffer.from(JSON.stringify(gltfObj));
    const pad = (4 - (jsonRaw.length % 4)) % 4;
    const jsonBuf = Buffer.concat([jsonRaw, Buffer.alloc(pad, 0x20)]);
    const buf = new ArrayBuffer(28 + jsonBuf.length + binSize);
    const v = new DataView(buf);
    v.setUint32(0, 0x46546c67, true);
    v.setUint32(4, 2, true);
    v.setUint32(8, buf.byteLength, true);
    v.setUint32(12, jsonBuf.length, true);
    v.setUint32(16, 0x4e4f534a, true);
    new Uint8Array(buf, 20, jsonBuf.length).set(jsonBuf);
    v.setUint32(20 + jsonBuf.length, binSize, true);
    v.setUint32(24 + jsonBuf.length, 0x004e4942, true);
    return buf;
  };

  assert.throws(() => parseGlbScene(makeGlb({
    meshes: [{ primitives: [{ attributes: { POSITION: 0 } }] }],
    accessors: [{ bufferView: 0, byteOffset: -4, componentType: 5126, count: 1, type: 'VEC3' }],
    bufferViews: [{ buffer: 0, byteOffset: 0, byteLength: 16 }],
  })), /Invalid accessor byteOffset/);

  assert.throws(() => parseGlbScene(makeGlb({
    meshes: [{ primitives: [{ attributes: { POSITION: 0 } }] }],
    accessors: [{ bufferView: 0, componentType: 5126, count: null, type: 'VEC3' }],
    bufferViews: [{ buffer: 0, byteOffset: 0, byteLength: 16 }],
  })), /Invalid accessor count/);

  assert.throws(() => parseGlbScene(makeGlb({
    meshes: [{ primitives: [{ attributes: { POSITION: 0 }, material: 0 }] }],
    accessors: [{ bufferView: 0, componentType: 5126, count: 1, type: 'VEC3' }],
    bufferViews: [{ buffer: 0, byteOffset: 0, byteLength: 12 }, { buffer: 0, byteOffset: 12, byteLength: 99 }],
    materials: [{ pbrMetallicRoughness: { baseColorTexture: { index: 0 } } }],
    textures: [{ source: 0 }],
    images: [{ bufferView: 1, mimeType: 'image/jpeg' }],
  })), /Image bufferView exceeds BIN chunk bounds/);
});
