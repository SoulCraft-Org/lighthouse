#!/usr/bin/env node
/**
 * csp-hashes.mjs: scan built HTML files with a quote-aware character scanner (no HTML regexes) and compute
 * deterministic SHA-256 CSP script-src hashes for inline <script> blocks without 'unsafe-inline'.
 *
 * Usage:
 *   node csp-hashes.mjs --dist dist --out src/data/csp-hashes.json
 *   node csp-hashes.mjs --dist dist --out src/data/csp-hashes.json --check
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

function walkHtml(dir, out = []) {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walkHtml(p, out);
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

function parseAttrs(tag) {
  const attrs = Object.create(null);
  let i = 0;
  while (i < tag.length && !/\s/.test(tag[i])) i++;
  while (i < tag.length) {
    while (i < tag.length && /[\s/]/.test(tag[i])) i++;
    if (i >= tag.length) break;
    const ks = i;
    while (i < tag.length && !/[\s=/>]/.test(tag[i])) i++;
    const key = tag.slice(ks, i).toLowerCase();
    while (i < tag.length && /\s/.test(tag[i])) i++;
    let val = '';
    if (tag[i] === '=') {
      i++;
      while (i < tag.length && /\s/.test(tag[i])) i++;
      const q = tag[i];
      if (q === '"' || q === "'") {
        i++;
        const vs = i;
        while (i < tag.length && tag[i] !== q) i++;
        val = tag.slice(vs, i);
        if (tag[i] === q) i++;
      } else {
        const vs = i;
        while (i < tag.length && !/[\s>]/.test(tag[i])) i++;
        val = tag.slice(vs, i);
      }
    }
    if (key) attrs[key] = val;
  }
  return attrs;
}

/** Extract executable inline script bodies from HTML using case-insensitive ASCII slices. */
export function inlineScripts(html) {
  const lower = html.toLowerCase();
  const out = [];
  let pos = 0;
  while (pos < html.length) {
    const start = lower.indexOf('<script', pos);
    if (start === -1) break;
    const next = lower[start + 7];
    if (next && !/[\s/>]/.test(next)) {
      pos = start + 7;
      continue;
    }
    let gt = start + 7;
    let quote = '';
    while (gt < html.length) {
      const ch = html[gt];
      if (quote) {
        if (ch === quote) quote = '';
      } else if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (ch === '>') {
        break;
      }
      gt++;
    }
    if (gt >= html.length) break;
    const close = lower.indexOf('</script', gt + 1);
    if (close === -1) break;
    const closeEnd = html.indexOf('>', close + 8);
    if (closeEnd === -1) break;
    const attrs = parseAttrs(html.slice(start + 1, gt));
    const type = (attrs.type ?? '').trim().toLowerCase();
    const isJson = type === 'application/ld+json' || type === 'application/json' || type === 'importmap';
    if (!Object.hasOwn(attrs, 'src') && !isJson) {
      const body = html.slice(gt + 1, close);
      if (body.length > 0) out.push(body);
    }
    pos = closeEnd + 1;
  }
  return out;
}

/** Return sorted unique `'sha256-...'` tokens across built HTML files under distDir. */
export function collectHashes(distDir) {
  const hashes = new Set();
  for (const file of walkHtml(distDir)) {
    const html = readFileSync(file, 'utf8');
    for (const body of inlineScripts(html)) {
      const digest = createHash('sha256').update(body, 'utf8').digest('base64');
      hashes.add(`'sha256-${digest}'`);
    }
  }
  return [...hashes].sort();
}

function runCli(argv = process.argv.slice(2)) {
  const dist = argv.includes('--dist') ? argv[argv.indexOf('--dist') + 1] : 'dist';
  const out = argv.includes('--out') ? argv[argv.indexOf('--out') + 1] : 'src/data/csp-hashes.json';
  const check = argv.includes('--check');
  const computed = collectHashes(dist);

  if (check) {
    const current = JSON.parse(readFileSync(out, 'utf8'));
    if (JSON.stringify(current) !== JSON.stringify(computed)) {
      console.error(`CSP hashes drifted: ${out} has ${current.length}, build emitted ${computed.length}.`);
      process.exit(1);
    }
    console.log(`CSP script hashes verified (${computed.length} hashes).`);
  } else {
    writeFileSync(out, JSON.stringify(computed, null, 2) + '\n', 'utf8');
    console.log(`Wrote ${computed.length} CSP script hashes to ${out}.`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  runCli();
}
