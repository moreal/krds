import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, readdirSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createManifest} from './partition.mjs';
import {runWorker} from './run-targets.mjs';
import {startTaskCache} from './task-cache.mjs';

const sha = 'a'.repeat(40);
async function withDirectory(run) {
  const directory = mkdtempSync(join(tmpdir(), 'krds-task-cache-'));
  try { await run(directory); } finally { rmSync(directory, {recursive: true, force: true}); }
}
function client({env}) {
  const send = (method, path, options = {}) => fetch(`${env.NX_SELF_HOSTED_REMOTE_CACHE_SERVER}${path}`, {method, headers: {authorization: `Bearer ${env.NX_SELF_HOSTED_REMOTE_CACHE_ACCESS_TOKEN}`}, ...options});
  return {send, get: hash => send('GET', `/v1/cache/${hash}`), put: (hash, body) => send('PUT', `/v1/cache/${hash}`, {body})};
}

test('a later run reuses stored results, and entries no task asked for are dropped', () => withDirectory(async directory => {
  const first = await startTaskCache({directory, reuseStored: true});
  assert.equal((await client(first).get('100')).status, 404);
  assert.equal((await client(first).put('100', 'kept')).status, 200);
  assert.equal((await client(first).put('200', 'stale')).status, 200);
  await first.close();
  const second = await startTaskCache({directory, reuseStored: true});
  const hit = await client(second).get('100');
  assert.equal(hit.status, 200); assert.equal(await hit.text(), 'kept');
  assert.deepEqual(second.stats, {reuseStored: true, hits: 1, misses: 0, stored: 0});
  await second.close();
  assert.deepEqual(readdirSync(directory), ['100']);
}));

test('with reuse off every task runs again and its new result replaces the stored one', () => withDirectory(async directory => {
  const first = await startTaskCache({directory, reuseStored: true});
  await client(first).put('100', 'old'); first.markVerified('100'); await first.close();
  const full = await startTaskCache({directory, reuseStored: false});
  assert.equal((await client(full).get('100')).status, 404);
  assert.equal(full.isVerified('100'), false);
  await client(full).put('100', 'new'); await full.close();
  const later = await startTaskCache({directory, reuseStored: true});
  assert.equal(await (await client(later).get('100')).text(), 'new');
  await later.close();
}));

test('requests without the token, outside the cache path or with another method are refused', () => withDirectory(async directory => {
  const cache = await startTaskCache({directory, reuseStored: true});
  try {
    const {send} = client(cache);
    assert.equal((await send('GET', '/v1/cache/100', {headers: {}})).status, 401);
    assert.equal((await send('PUT', '/v1/cache/100', {headers: {authorization: 'Bearer wrong'}, body: 'x'})).status, 401);
    assert.equal((await send('GET', '/v1/cache/..%2Fsecret')).status, 404);
    assert.equal((await send('DELETE', '/v1/cache/100')).status, 405);
    assert.deepEqual(readdirSync(directory), []);
  } finally { await cache.close(); }
}));

test('build restoration is verified once per set of task inputs, and only target commands see the task cache', () => withDirectory(async directory => {
  const names = ['krds-react'];
  const nodes = {'krds-react': {data: {tags: ['layer:adapter', 'framework:react'], targets: {test: {}, build: {}, contract: {}}}}};
  const manifest = createManifest({projects: names, targets: {test: names, build: names, contract: names}, scope: {mode: 'full', reason: 'task cache fixture'}, unsupported: []}, nodes, sha);
  const run = async (hashes, reuseStored) => {
    const taskCache = await startTaskCache({directory, reuseStored});
    const labels = [];
    const runner = async command => {
      const {label} = command;
      labels.push(label);
      if (label.endsWith(':cache')) { assert.equal(command.env.NX_SELF_HOSTED_REMOTE_CACHE_SERVER, undefined); return {status: 'failed'}; }
      const target = label.split(':')[1];
      await client(taskCache).get(hashes[target]); await client(taskCache).put(hashes[target], target);
      return {status: 'passed'};
    };
    const result = await runWorker(manifest, 'stable-react', {sourceSha: sha, resultPath: join(directory, '..', `${sha}-${process.pid}.json`), budgetMs: 10_000_000, runner, taskCache});
    if (labels.at(-1).endsWith(':cache')) taskCache.markVerified([hashes.test, hashes.build].sort().join(','));
    await taskCache.close();
    return {labels, result};
  };
  const hashes = {test: '1', build: '2', contract: '3'};
  try {
    assert.equal((await run(hashes, true)).labels.at(-1), 'stable-react:cache');
    const again = await run({...hashes, contract: '4'}, true);
    assert.ok(!again.labels.includes('stable-react:cache'));
    assert.equal(again.result.status, 'passed'); assert.equal(again.result.cache.reused, true);
    assert.equal((await run({...hashes, build: '5'}, true)).labels.at(-1), 'stable-react:cache');
    assert.equal((await run(hashes, false)).labels.at(-1), 'stable-react:cache');
  } finally { rmSync(join(directory, '..', `${sha}-${process.pid}.json`), {force: true}); }
}));
