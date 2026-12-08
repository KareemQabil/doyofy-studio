#!/usr/bin/env node
// Render the showcase: Behance modules, README images and viewport QA shots.
// Usage: node showcase/tools/render.mjs [outDir]   (needs Playwright + a Chromium)
// CHROMIUM_EXECUTABLE_PATH overrides the browser binary.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(process.argv[2] || join(ROOT, 'out'));
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff': 'font/woff', '.woff2': 'font/woff2' };

const server = createServer(async (req, res) => {
  const p = join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try { const body = await readFile(p.endsWith('/') ? join(p, 'index.html') : p); res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }); res.end(body); }
  catch { res.writeHead(404); res.end('missing'); console.error('404', req.url); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/index.html`;

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || undefined });
const missing = [];
async function open(viewport, query = '', dpr = 2, file = 'index.html') {
  const page = await browser.newPage({ viewport, deviceScaleFactor: dpr });
  page.on('response', r => { if (r.status() >= 400) missing.push(r.url()); });
  page.on('pageerror', e => missing.push('pageerror ' + e.message));
  await page.goto(base.replace('index.html', file) + query, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))));
  return page;
}

// 1) Behance modules — one image per section at 1400 CSS px, DPR 2 → 2800 px wide.
await mkdir(join(OUT, 'behance'), { recursive: true });
const ex = await open({ width: 1400, height: 1000 }, '?export');
const mods = await ex.$$('section.m');
let i = 0;
for (const m of mods) {
  const id = await m.getAttribute('data-module');
  const b = await m.boundingBox();
  const y = Math.ceil(b.y), h = Math.floor(b.y + b.height) - y;
  await ex.setViewportSize({ width: 1400, height: Math.max(1000, h) });
  await ex.screenshot({ path: join(OUT, 'behance', `${id}.png`), clip: { x: 0, y, width: 1400, height: h }, fullPage: true });
  i++;
}
// overflow check: no element wider than the canvas
const overflow = await ex.evaluate(() => document.documentElement.scrollWidth);
await ex.close();

// 1b) Behance cover (1616×1264) and GitHub social preview (1280×640).
for (const [name, vp, q] of [['00-cover-1616x1264', { width: 808, height: 632 }, ''], ['social-preview-1280x640', { width: 640, height: 320 }, '?social']]) {
  const p = await open(vp, q, 2, 'cover.html');
  await p.screenshot({ path: join(OUT, 'behance', `${name}.png`) });
  await p.close();
}

// 2) Viewport QA — full-page reading layout at the three reference sizes.
await mkdir(join(OUT, 'qa'), { recursive: true });
const qa = [];
for (const [w, h] of [[390, 844], [768, 1024], [1440, 900]]) {
  const p = await open({ width: w, height: h }, '', 1);
  const sw = await p.evaluate(() => document.documentElement.scrollWidth);
  qa.push({ viewport: `${w}x${h}`, scrollWidth: sw, horizontalOverflow: sw > w });
  await p.screenshot({ path: join(OUT, 'qa', `reader-${w}x${h}.png`), fullPage: true });
  await p.close();
}
await browser.close();
server.close();
console.log(JSON.stringify({ modules: i, exportScrollWidth: overflow, qa, missing }, null, 2));
if (missing.length) process.exitCode = 1;
