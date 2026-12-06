import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';

const site = resolve(import.meta.dirname, '..');
const root = resolve(site, '../..');
const json = async path => JSON.parse(await readFile(path, 'utf8'));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

test('Astro pipeline retains directory indexes and .html pages with public Solid SSR', async () => {
  assert.ok(existsSync(resolve(site, 'astro.config.mjs')), 'Astro pipeline configuration must exist');
  const baseline = await json(resolve(site, 'tests/fixtures/vitepress-baseline.json'));
  const routes = await json(resolve(site, 'src/generated/routes.json'));
  const pages = await json(resolve(site, 'src/generated/pages.json'));
  const navigation = await json(resolve(site, 'src/generated/navigation.json'));
  assert.deepEqual(navigation.flatMap(section => (section.children??[section]).map(page => page.id)).sort(), pages.filter(page => page.sourcePath && page.sourcePath !== 'index.md').map(page => page.currentId).sort(), 'each non-home document belongs to one navigation section or direct leaf');
  assert.deepEqual(routes.map(route => route.outputPath).sort(), baseline.pages.map(page => page.path).sort());
  for (const route of routes) assert.ok(existsSync(resolve(site, 'dist', route.outputPath)), route.outputPath);
  const html = await readFile(resolve(site, 'dist/components/button.html'), 'utf8');
  assert.match(html, /data-krds-component="link"/);
  assert.match(html, /data-krds-component="table"/);
  assert.match(html, /사용법/);
  for (const page of baseline.pages) {
    const built = await readFile(resolve(site, 'dist', page.path), 'utf8');
    const ids = [...built.matchAll(/<h[1-6]\b[^>]*\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, `${page.path}: heading IDs are unique`);
    assert.deepEqual(ids, page.headingIds, page.path);
  }
  assert.match(html, /\/krds\//);
});

test('a single-page section renders no section navigation and no empty previous/next nav', async () => {
  // The SolidJS compiler writes static template text as numeric character references.
  const built = async path => (await readFile(resolve(site, 'dist', path), 'utf8')).replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));
  for (const path of ['legal/index.html', 'compatibility/index.html']) {
    const html = await built(path);
    assert.match(html, /data-docs-section-nav="absent"/, path);
    for (const pattern of [/class="docs-sidebar"/, /docs-section-trigger/, /docs-section-dialog/, /이전과 다음 문서/]) assert.doesNotMatch(html, pattern, `${path}: ${pattern}`);
  }
  const grouped = await built('components/badge.html');
  assert.match(grouped, /data-docs-section-nav="present"/);
  for (const pattern of [/class="docs-sidebar"/, /id="docs-section-trigger"/, /이전과 다음 문서/]) assert.match(grouped, pattern);
  const home = await built('index.html');
  assert.match(home, /class="docs-sidebar"/, 'home lists the sections');
  for (const id of ['getting-started', 'components', 'patterns']) assert.match(home, new RegExp(`href="/krds/${id === 'getting-started' ? 'getting-started/installation' : `${id}/index`}\\.html"`), id);
});

test('migration downloads and historical identities follow the explicit current-input allowlist', async () => {
  const baseline = await json(resolve(site, 'tests/fixtures/vitepress-baseline.json'));
  const allowlist = await json(resolve(site, 'migration-current-inputs.json'));
  const metadata = await json(resolve(site, 'public/docs-metadata.json'));
  assert.equal(baseline.downloads.length, 537);
  assert.equal(baseline.declarations.length, 378);
  assert.equal(baseline.checkpoints.length, 62);
  const current = new Map(metadata.distributedSources.map(record => [record.outputPath, record]));
  assert.deepEqual([...current.keys()].sort(), baseline.downloads.map(record => record.outputPath));
  const changed = [];
  for (const before of baseline.downloads) {
    const bytes = await readFile(resolve(site, 'public', before.outputPath));
    const after = { bytes: bytes.length, sha256: hash(bytes) };
    assert.equal(after.sha256, current.get(before.outputPath).sha256, before.outputPath);
    if (before.sha256 !== after.sha256) {
      const allowed = allowlist.records.find(record => record.sourcePath === before.sourcePath);
      assert.ok(allowed && before.kind === 'current-input', `unlisted or historical change: ${before.sourcePath}`);
      assert.equal(after.sha256, hash(await readFile(resolve(root, before.sourcePath))), `current bytes: ${before.sourcePath}`);
      changed.push({ sourcePath: before.sourcePath, before: before.sha256, after: after.sha256, reason: allowed.reason });
    }
  }
  for (const record of baseline.declarations) assert.equal(hash(await readFile(resolve(root, record.checkpointPath))), record.sha256, record.checkpointPath);
  for (const checkpoint of baseline.checkpoints) for (const proof of checkpoint.proofInputs) assert.equal(hash(await readFile(resolve(root, proof.path))), proof.sha256, proof.path);
  const report = await json(resolve(site, 'migration-current-input-diff.json'));
  assert.deepEqual(report.changes, changed);
});
