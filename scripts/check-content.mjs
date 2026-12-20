#!/usr/bin/env node
// Fails on copy that breaks the site's content rules: boast numbers,
// visible placeholders, retired systems, unbacked claims, and anything
// that leaks homelab topology (host names, IPs, site codes).
// Spec: docs/superpowers/specs/2026-12-20-content-rewrite-design.md
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const RULES = [
  [/\$\d/, 'money figure'],
  [/\d+%/, 'percentage'],
  [/\b\d+\+\s/, 'N+ count'],
  [/\[[a-z][^\]]*·[^\]]*\]/i, 'visible placeholder'],
  [/\bTODO\b/, 'TODO'],
  [/\b(?:ed|bd|rpi|dns)-n\d\b|\bhx90\b|\b(?:cm|jb)-nas\b|talos-(?:core|dev|prod)/, 'host name'],
  [/\b10\.\d+\.\d+\.\d+\b/, 'IP address'],
  [/\b(?:1276|1501)\b/, 'site code'],
  [/\bLGTM\b|\bLoki\b|\bMimir\b|\bAlloy\b/, 'retired system'],
  [/\bN8N\b/i, 'unbacked claim'],
  [/days since/i, 'stat joke'],
];

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name !== 'beans') yield* files(p); // ponytail: /beans is the design-system demo, not site copy
    } else if (/\.(ts|html|txt)$/.test(name) && !name.endsWith('.spec.ts')) yield p;
  }
}

let hits = 0;
for (const dir of ['src/app/content', 'src/app/pages', 'public']) {
  for (const file of files(join(root, dir))) {
    readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      const t = line.trim();
      if (t.startsWith('//') || t.startsWith('*') || t.startsWith('/*')) return;
      for (const [re, why] of RULES) {
        if (re.test(line)) {
          hits++;
          console.log(`${relative(root, file)}:${i + 1}  ${why}: ${t.slice(0, 100)}`);
        }
      }
    });
  }
}
if (hits) {
  console.error(`\ncheck-content: ${hits} problem(s)`);
  process.exit(1);
}
console.log('check-content: clean');
