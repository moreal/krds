import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { hashCode, instanceId, normalizeClientManifest, sortBundleGraph } from './qwik-manifest.mjs';
import { portableSvelteHeadIds, svelteHash } from './svelte-head.mjs';
const root = join(import.meta.dirname, '../..');

test('qwik client manifest normalization removes host-dependent order, OS name and recomputes the optimizer hash', () => {
 const linux = { version: '1', options: {}, bundles: { 'q-a.js': {} }, assets: { 'assets/b.svg': { size: 1 }, 'assets/a.svg': { size: 2 } }, symbols: {}, manifestHash: 'x', platform: { qwik: '1.20.3', env: 'node', os: 'linux', node: '24.18.0' } };
 const darwin = { ...linux, assets: { 'assets/a.svg': { size: 2 }, 'assets/b.svg': { size: 1 } }, manifestHash: 'y', platform: { ...linux.platform, os: 'darwin' } };
 const a = normalizeClientManifest(linux), b = normalizeClientManifest(darwin);
 assert.equal(JSON.stringify(a), JSON.stringify(b));
 assert.deepEqual(Object.keys(a), ['version', 'options', 'bundles', 'assets', 'symbols', 'manifestHash', 'platform']);
 assert.deepEqual(Object.keys(a.assets), ['assets/a.svg', 'assets/b.svg']);
 assert.equal('os' in a.platform, false);
 assert.equal(a.platform.node, '24.18.0');
 const { manifestHash, platform, ...hashed } = a;
 assert.equal(manifestHash, hashCode(JSON.stringify(hashed)), 'hash covers exactly what the optimizer hashes');
 assert.match(manifestHash, /^[0-9a-z]+$/);
});
test('qwik manifest and bundle graph do not depend on which module finished transforming first', () => {
 const early = { version: '1', mapping: { s_b: 'q-b.js', s_a: 'q-a.js' }, symbols: { s_b: { hash: 'b' }, s_a: { hash: 'a' } } };
 const late = { version: '1', mapping: { s_a: 'q-a.js', s_b: 'q-b.js' }, symbols: { s_a: { hash: 'a' }, s_b: { hash: 'b' } } };
 assert.equal(JSON.stringify(normalizeClientManifest(early)), JSON.stringify(normalizeClientManifest(late)));
 const graph = { bundles: { 'q-b.js': { size: 1 }, b: {}, a: {} } };
 sortBundleGraph(graph);
 assert.deepEqual(Object.entries(graph.bundles), [['a', {}], ['b', {}], ['q-b.js', { size: 1 }]]);
});
test('qwik instance ids are stable per preview identity and valid base-36 tokens', () => {
 assert.equal(instanceId('badge', 'default'), instanceId('badge', 'default'));
 assert.notEqual(instanceId('badge', 'default'), instanceId('button', 'default'));
 assert.match(instanceId('badge', 'default'), /^[0-9a-z]+$/);
});
test('qwik builder hands the normalized manifest to the SSR stage and sets q:instance', () => {
 const build = readFileSync(join(root, 'apps/fixture-qwik/src/docs-preview/build.mjs'), 'utf8');
 assert.match(build, /normalizeClientManifest\(/);
 assert.match(build, /QWIK_DOCS_CLIENT_MANIFEST/);
 const config = readFileSync(join(root, 'apps/fixture-qwik/vite.docs-preview.config.ts'), 'utf8');
 assert.match(config, /manifestInput: JSON\.parse\(readFileSync\(process\.env\.QWIK_DOCS_CLIENT_MANIFEST/);
 const ssr = readFileSync(join(root, 'apps/fixture-qwik/src/docs-preview/entry.ssr.tsx'), 'utf8');
 assert.match(ssr, /const stable = instanceId\(componentId, exampleId\)/);
 assert.match(ssr, /result\.html\.replaceAll\(generated, stable\)/);
});
test('svelte preview scopes CSS by repository-relative filename, never the absolute checkout path', () => {
 const config = readFileSync(join(root, 'apps/fixture-svelte/vite.docs-preview.config.ts'), 'utf8');
 assert.match(config, /cssHash: \(\{ hash, css, filename \}\) => `svelte-\$\{hash\(filename \? relative\(root, filename\)/);
});

test('svelte:head ids become checkout-independent: two absolute paths compile to identical client code', () => {
 const { compile } = createRequire(join(root, 'apps/fixture-svelte/package.json'))('svelte/compiler');
 const source = '<svelte:head><title>미리보기</title></svelte:head><p>본문</p>';
 const outputs = ['/home/runner/work/krds/krds', '/Users/someone/github/krds'].map(checkout => {
  const filename = `${checkout}/packages/svelte/dist/components/Favicon.svelte`;
  const compiled = compile(source, { filename, generate: 'client' }).js.code;
  assert.ok(compiled.includes(svelteHash(filename)), 'svelteHash mirrors the compiler hash of the absolute filename');
  const result = portableSvelteHeadIds({ root: checkout }).transform(compiled, filename);
  assert.ok(result, 'the head id is rewritten');
  return result.code;
 });
 assert.equal(outputs[0], outputs[1]);
 assert.ok(outputs[0].includes(svelteHash('packages/svelte/dist/components/Favicon.svelte')));
 const plugin = portableSvelteHeadIds({ root: '/r' });
 assert.equal(plugin.transform('export const x = 1;', '/r/a.svelte'), null, 'untouched when no head id is present');
 assert.equal(plugin.transform('head("abc")', '/r/a.ts'), null, 'only .svelte modules');
 const config = readFileSync(join(root, 'apps/fixture-svelte/vite.docs-preview.config.ts'), 'utf8');
 assert.match(config, /portableSvelteHeadIds\(\{ root \}\)/);
});
