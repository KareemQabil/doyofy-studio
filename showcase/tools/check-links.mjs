#!/usr/bin/env node
// Check that every local link and image in the presentation surfaces resolves.
// Covers: README.md, README.ar.md, CONTRIBUTING.md, docs/README.md, docs/case-study/*.md,
// showcase/README.md, showcase/index.html, showcase/cover.html, showcase/styles.css.
// External URLs are not fetched (CI stays offline-safe); anchors to headings in Markdown are checked.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const files = ['README.md', 'README.ar.md', 'CONTRIBUTING.md', 'docs/README.md', 'showcase/README.md',
  'showcase/index.html', 'showcase/cover.html', 'showcase/styles.css',
  ...readdirSync(join(ROOT, 'docs/case-study')).filter(f => f.endsWith('.md')).map(f => `docs/case-study/${f}`)];

const slug = h => h.trim().toLowerCase().replace(/<[^>]+>/g, '').replace(/[`*_~]/g, '')
  .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, '').replace(/\s/g, '-');
const anchorsOf = path => {
  const txt = readFileSync(path, 'utf8');
  return new Set([...txt.matchAll(/^#{1,6}\s+(.+)$/gm)].map(m => slug(m[1])));
};

let problems = 0, checked = 0;
for (const f of files) {
  const abs = join(ROOT, f);
  if (!existsSync(abs)) { console.error(`missing source file: ${f}`); problems++; continue; }
  const txt = readFileSync(abs, 'utf8').replace(/```[\s\S]*?```/g, '');
  const refs = [
    ...[...txt.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)].map(m => m[1]),
    ...[...txt.matchAll(/\s(?:src|href)="([^"]+)"/g)].map(m => m[1]),
    ...[...txt.matchAll(/url\(([^)]+)\)/g)].map(m => m[1].replace(/['"]/g, '')),
  ];
  for (const ref of refs) {
    if (/^(https?:|mailto:|data:|#$)/.test(ref)) continue;
    checked++;
    const [p, hash] = ref.split('#');
    const target = p ? resolve(dirname(abs), decodeURIComponent(p)) : abs;
    if (!existsSync(target)) { console.error(`${f}: broken link → ${ref}`); problems++; continue; }
    if (hash && target.endsWith('.md') && statSync(target).isFile() && !anchorsOf(target).has(hash)) {
      console.error(`${f}: missing anchor → ${ref}`); problems++;
    }
  }
}
console.log(`checked ${checked} local references in ${files.length} files: ${problems ? problems + ' problem(s)' : 'all resolve'}`);
process.exit(problems ? 1 : 0);
