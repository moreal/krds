#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const { sources } = JSON.parse(readFileSync(resolve(import.meta.dirname, 'sources.json'), 'utf8'));
let changed = 0;
for (const source of sources) {
  const response = await fetch(source.url, { headers: { 'user-agent': 'Mozilla/5.0' } });
  if (!response.ok) { console.log(`${source.url}: HTTP ${response.status}`); changed++; continue; }
  const sha256 = createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex');
  if (sha256 === source.sha256) continue;
  console.log(`${source.url}: changed since ${source.retrievedAt}; review ${source.usedBy.join(', ')}`);
  changed++;
}
console.log(changed ? `\n${changed} official page(s) need review.` : `sources: ${sources.length} official pages unchanged`);
process.exit(changed ? 1 : 0);
