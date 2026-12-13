import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {readYamlFile} from 'nx/src/utils/fileutils.js';
import {root} from './common.mjs';
import {releaseSteps} from './collect-release-evidence.mjs';
const phases = await import('./check-release-phase.mjs').catch(() => ({}));
const workflow = readFileSync(`${root}/.github/workflows/release-prepare.yml`, 'utf8');
function job(name) {
  const sections = workflow.split('\njobs:\n')[1].split(/^  ([\w-]+):\n/m);
  const index = sections.indexOf(name);
  assert.ok(index >= 0, `Missing job ${name}`);
  return sections[index + 1];
}

test('release phase must be explicit and one of the two supported choices', () => {
  assert.equal(typeof phases.parsePhase, 'function');
  for (const phase of ['prepare-versions', 'verify-candidate']) assert.equal(phases.parsePhase(['--phase', phase]), phase);
  for (const args of [[], ['--phase'], ['--phase', 'auto'], ['--phase', 'verify-candidate', '--apply']]) assert.throws(() => phases.parsePhase(args), /phase/i);
});

test('a version preview reads HEAD when there is one and runs without one', () => {
  assert.match(phases.optionalHeadSha(), /^[a-f0-9]{40}$/);
  const empty = mkdtempSync(join(tmpdir(), 'krds-no-head-'));
  try {
    spawnSync('git', ['init', '-q', empty]);
    assert.equal(phases.optionalHeadSha({cwd: empty}), null);
  } finally { rmSync(empty, {recursive: true, force: true}); }
});

test('candidate verification requires the real requested HEAD and unchanged source', () => {
  assert.equal(typeof phases.assertVerifySource, 'function');
  const state = {head: 'a'.repeat(40), expectedSha: 'a'.repeat(40), trackedChanges: [], untrackedFiles: []};
  assert.doesNotThrow(() => phases.assertVerifySource(state));
  assert.throws(() => phases.assertVerifySource({...state, head: null}), /HEAD|commit/);
  assert.throws(() => phases.assertVerifySource({...state, expectedSha: undefined}), /source SHA/);
  assert.throws(() => phases.assertVerifySource({...state, expectedSha: 'b'.repeat(40)}), /source SHA/);
  for (const path of ['packages/react/package.json', 'packages/react/CHANGELOG.md', 'yarn.lock', 'packages/assets/LICENSE.md', 'docs/generated/catalog.md', 'apps/docs/public/catalog.json']) {
    assert.throws(() => phases.assertVerifySource({...state, trackedChanges: [path]}), /HEAD|source/);
    assert.throws(() => phases.assertVerifySource({...state, untrackedFiles: [path]}), /HEAD|source/);
  }
});

test('only the existing T16 generated evidence directories are exempt at phase entry', () => {
  assert.equal(typeof phases.assertVerifySource, 'function');
  const generated = ['docs/releases/0.1.0/verification.json', 'artifacts/manifest.json', 'test-results/ci/log.txt', '.nx/workspace-data/result.json', '.superpowers/notes.md', '.agents/local', '.codex/local', '.aws/local'];
  assert.doesNotThrow(() => phases.assertVerifySource({head: 'a'.repeat(40), expectedSha: 'a'.repeat(40), trackedChanges: generated, untrackedFiles: generated}));
});

test('version preparation is an explicit dry-run-only preview with retained failing logs', () => {
  assert.match(workflow, /phase:\n\s+description:[^\n]+\n\s+required: true\n\s+type: choice\n\s+default: prepare-versions\n\s+options:\n\s+- prepare-versions\n\s+- verify-candidate/);
  const preview = job('version-preview');
  assert.ok(preview.includes("inputs.phase == 'prepare-versions'"));
  assert.ok(preview.includes('check-release-phase.mjs --phase prepare-versions'));
  assert.ok(preview.includes('check-plans.mjs'));
  assert.ok(preview.includes('prepare-release.mjs --dry-run'));
  assert.ok(preview.includes('set -o pipefail'));
  assert.ok(preview.includes('if: always()'));
  for (const forbidden of ['--apply', 'verify:release', 'create-candidate.mjs', 'run-targets.mjs']) assert.ok(!preview.includes(forbidden), `Preview must not execute ${forbidden}`);
});

test('reviewed candidate verification never reapplies consumed plans and keeps final acceptance mandatory', () => {
  const validation = job('prepare');
  assert.ok(validation.includes("inputs.phase == 'verify-candidate'"));
  assert.ok(validation.includes('node tools/ci/collect-release-evidence.mjs'));
  const steps=releaseSteps({directory:'test-results/release/phases',ssrDirectory:'test-results/t13/ssr-runs/phases'});
  assert.deepEqual(steps.find(step=>step.id==='phase').args,['tools/ci/check-release-phase.mjs','--phase','verify-candidate']);
  for (const forbidden of ['check-plans.mjs', 'prepare-release.mjs', '--apply']) assert.ok(!validation.includes(forbidden), `Versioned candidate must not execute ${forbidden}`);
  assert.ok(validation.includes('create-candidate.mjs'));
  const final = job('verify-release');
  assert.ok(final.includes('needs: prepare'));
  assert.ok(final.includes("always() && inputs.phase == 'verify-candidate'"));
  assert.ok(final.includes('test "$PREPARATION_RESULT" = success'));
  assert.ok(final.includes('node tools/yarn.mjs verify:release'));
  assert.ok(workflow.includes('KRDS_RELEASE_SOURCE_SHA: ${{ github.sha }}'));
  assert.ok(!workflow.includes('--apply'));
});

test('ordinary CI requires version plans for PRs while retaining all validation on other events', () => {
  const ci = readYamlFile(`${root}/.github/workflows/ci.yml`);
  const common = ci.jobs['select-and-check'].steps;
  const plans = common.find(step => step.name === 'Require package-specific Nx version plans');
  assert.equal(plans.if, "${{ github.event_name == 'pull_request' }}");
  assert.equal(plans.run.trim(), 'node tools/yarn.mjs exec node tools/ci/check-plans.mjs');
  assert.ok(common.some(step => step.run?.includes('tools/ci/check-release-config.mjs')));
  for (const name of ['native-stable', 'native-shared', 'native-docs']) {
    assert.equal(ci.jobs[name].needs, 'select-and-check');
    assert.ok(ci.jobs[name].steps.some(step => step.run?.includes('tools/ci/run-targets.mjs')));
    assert.equal(ci.jobs[name].if, undefined, 'Native validation remains required on every event');
  }
  assert.ok(job('version-preview').includes('node tools/ci/check-plans.mjs'));
});

test('restoring a candidate leaves exactly the candidate version plans', () => {
  const repo = mkdtempSync(join(tmpdir(), 'krds-restore-'));
  const run = (binary, args) => { const result = spawnSync(binary, args, {cwd: repo, encoding: 'utf8'}); assert.equal(result.status, 0, result.stderr); return result.stdout.trim(); };
  const put = (path, text) => { mkdirSync(dirname(join(repo, path)), {recursive: true}); writeFileSync(join(repo, path), text); };
  const sha256 = path => createHash('sha256').update(readFileSync(join(repo, path))).digest('hex');
  try {
    for (const path of ['tools/ci/common.mjs', 'tools/ci/restore-candidate.mjs', 'compatibility/toolchain.json']) put(path, readFileSync(join(root, path)));
    run('git', ['init', '-q']);
    run('git', ['-c', 'user.name=test', '-c', 'user.email=test@example.invalid', 'commit', '-q', '--allow-empty', '-m', 'source']);
    put('yarn.lock', 'candidate lock\n'); put('artifacts/manifest.json', '{}\n'); put('.nx/version-plans/kept.md', 'candidate plan\n');
    run('tar', ['-czf', 'candidate.tgz', 'yarn.lock', 'artifacts/manifest.json', '.nx/version-plans/kept.md']);
    put('test-results/ci/candidate.tgz', readFileSync(join(repo, 'candidate.tgz')));
    put('test-results/ci/candidate.json', JSON.stringify({sourceSha: run('git', ['rev-parse', 'HEAD']), archiveSha256: sha256('test-results/ci/candidate.tgz'), lockfileSha256: sha256('yarn.lock'), artifactManifestSha256: sha256('artifacts/manifest.json')}));
    put('.nx/version-plans/dropped.md', 'plan the candidate no longer has\n');
    run(process.execPath, ['tools/ci/restore-candidate.mjs']);
    assert.deepEqual(readdirSync(join(repo, '.nx/version-plans')), ['kept.md']);
  } finally { rmSync(repo, {recursive: true, force: true}); }
});
