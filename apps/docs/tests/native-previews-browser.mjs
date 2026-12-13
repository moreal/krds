// Native preview acceptance runner. Serves the final assembled tree under /krds/.
//   node tests/native-previews-browser.mjs                     # full gate (coverage enforced)
//   ... --framework react [--slice 1/4|button,modal] [--browser chromium|webkit]   # development filters
//   ... --reuse ledger.json   # skip units that passed before and whose inputs are byte-identical (reuse.mjs)
// Filters narrow development runs only; the unfiltered command enforces the complete matrix.
// --reuse is not a filter: every planned unit still needs a passing result, fresh or reused.
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { chromium, webkit } from '@playwright/test';
import { loadDefinitions } from '../../../tools/docs-previews/assemble.mjs';
import { parseArgs, coverage, planRows, verdict, VISUAL, pair } from './native-previews/plan.mjs';
import { serve } from './native-previews/server.mjs';
import { runRow, sha256 } from './native-previews/row.mjs';
import { shellProof } from './native-previews/shell.mjs';
import { captureVisual, captureText200 } from './native-previews/visual.mjs';
import { fingerprint, openLedger, reusable, remember, closeLedger } from './native-previews/reuse.mjs';

const site = resolve(import.meta.dirname, '..'), root = resolve(site, '../..'), dist = resolve(site, 'dist');
const evidence = resolve(site, 'test-results/native-previews');
await mkdir(evidence, { recursive: true });
const options = parseArgs(process.argv.slice(2));
const registryBytes = await readFile(resolve(dist, 'demo-registry.json'));
const registry = JSON.parse(registryBytes), registryHash = sha256(registryBytes);
const acceptanceDoc = JSON.parse(await readFile(resolve(site, 'demo-acceptance.json')));
const acceptance = new Map(acceptanceDoc.items.map(i => [i.acceptanceId, i]));
const definitions = loadDefinitions({ root });
const label = options.filtered ? `-${[options.frameworks.join('+') || 'all', options.slice ? (options.slice.kind === 'shard' ? `${options.slice.index}of${options.slice.total}` : options.slice.components.join('+')) : null].filter(Boolean).join('-')}` : '';
const resultPath = resolve(evidence, `results-${options.browser}${label}.json`);
const report = { schemaVersion: 1, browser: options.browser, filters: { frameworks: options.frameworks, slice: options.slice }, filtered: options.filtered, registrySha256: registryHash, startedAt: new Date().toISOString() };
const ledgerPath = options.reuse ? resolve(options.reuse) : null;
const finish = async (status, extra) => { Object.assign(report, extra, { status, finishedAt: new Date().toISOString() }); await writeFile(resultPath, JSON.stringify(report, null, 2) + '\n'); };

const { problems: coverageProblems, selected } = coverage({ registry, definitions, acceptance: acceptanceDoc, options });
if (coverageProblems.length) {
  await finish('failed', { coverageProblems });
  console.error(`Coverage failed (${coverageProblems.length}):\n  ${coverageProblems.slice(0, 40).join('\n  ')}${coverageProblems.length > 40 ? '\n  …' : ''}`);
  process.exit(1);
}
const manifests = new Map();
for (const framework of [...new Set(registry.filter(r => r.status === 'playable').map(r => r.framework))]) {
  const bytes = await readFile(resolve(dist, 'previews', framework, 'artifact-manifest.json'));
  manifests.set(framework, { ...JSON.parse(bytes), sha256: sha256(bytes) });
}
const planned = planRows({ registry, options });
if (!planned.length) { await finish('failed', { coverageProblems: ['empty suite: no planned rows'] }); console.error('Empty suite: no planned rows'); process.exit(1); }

const server = await serve(dist);
const browserName = options.browser;
const browser = await (browserName === 'webkit' ? webkit : chromium).launch({ headless: true });
const results = [], shell = [], visual = [], text200 = [];
// Everything all units share. A change in any of it (runner code, lockfile, acceptance inventory,
// browser build, Node, runner image) empties the ledger, so every unit runs again.
async function environment() {
  const runner = resolve(site, 'tests/native-previews');
  const files = [...(await readdir(runner)).sort().map(name => resolve(runner, name)), import.meta.filename, resolve(root, 'tools/docs-previews/assemble.mjs'), resolve(root, 'tools/docs-previews/contract.mjs'), resolve(site, 'demo-acceptance.json'), resolve(root, 'yarn.lock')];
  return fingerprint({ files: await Promise.all(files.map(async file => sha256(await readFile(file)))), browser: [browserName, browser.version()], node: process.version, platform: [process.platform, process.arch], image: [process.env.ImageOS ?? null, process.env.ImageVersion ?? null] });
}
const ledger = ledgerPath ? openLedger(await readFile(ledgerPath, 'utf8').catch(() => undefined), { browser: browserName, environment: await environment() }) : null;
const reuse = { reused: 0, ran: 0 };
/** Run one unit, or take its earlier passing result when its inputs and everything it read are unchanged. */
async function unit(kind, id, given, run) {
  const key = `${kind}:${id}`;
  if (!ledger) return run(undefined);
  const inputs = fingerprint(given), record = ledger.prior[key];
  if (reusable(record, { inputs, hashOf: server.hashOf }).ok) { remember(ledger, key, { reused: true }); reuse.reused++; return { ...record.result, reused: record.provenance }; }
  const result = await run(key);
  remember(ledger, key, { inputs, result }); reuse.ran++;
  return result;
}
const from = result => result.reused ? ` [reused from ${result.reused.sourceSha?.slice(0, 7) ?? 'an earlier run'}]` : '';
const rowsOf = (framework, ids) => registry.filter(r => r.framework === framework && ids.includes(r.componentId));
const visualOf = entry => unit('visual', pair(entry), { entry }, key => captureVisual({ browser, browserName, origin: server.origin, entry, evidence, site, acceptance, unit: key }));
try {
  // Shell/frame-boundary proof (incl. 320 px and 200 % text) for every selected framework with a playable Button/Accordion.
  for (const framework of selected) {
    if (options.slice) break;
    if (!['button', 'accordion'].every(id => registry.some(r => r.framework === framework && r.componentId === id && r.status === 'playable'))) continue;
    // The proof reads the framework's Button/Accordion rows and switches to another framework's Button.
    const proof = await unit('shell', framework, registry.filter(r => ['button', 'accordion'].includes(r.componentId)), key => shellProof({ browser, browserName, origin: server.origin, framework, registry, evidence, unit: key }));
    shell.push(proof);
    console.log(`[shell ${browserName}/${framework}] ${proof.status}${proof.error ? ': ' + proof.error : ''}${from(proof)}`);
    for (const line of proof.lines) console.log(`  ${line}`);
  }
  // Matrix rows, bounded parallelism; each row has its own context.
  const workers = Math.max(1, Number(process.env.NATIVE_PREVIEWS_WORKERS ?? 4));
  let next = 0;
  await Promise.all(Array.from({ length: workers }, async () => {
    while (next < planned.length) {
      const { entry, reasons } = planned[next++];
      const manifest = manifests.get(entry.framework);
      // A reused row keeps its observations; why it was planned and the registry it belongs to are this run's.
      const row = { ...await unit('row', pair(entry), { entry, manifest: manifest.sha256 }, key => runRow({ browser, browserName, origin: server.origin, entry, manifest, registryHash, acceptance, evidence, site, reasons, clipboard: browserName === 'chromium', unit: key })), reasons, registrySha256: registryHash };
      results.push(row);
      console.log(`${row.status === 'passed' ? 'ok  ' : 'FAIL'} ${pair(entry)} (${reasons.join(',')}) ${row.status === 'passed' ? '' : row.error}${from(row)}`);
    }
  }));
  // Visual audit captures: the audit set in every selected framework.
  if (!options.slice) for (const framework of selected) {
    for (const id of VISUAL) {
      const entry = registry.find(r => r.framework === framework && r.componentId === id && r.exampleId === 'default' && r.status === 'playable');
      if (!entry) continue;
      const v = await visualOf(entry);
      visual.push(v);
      if (v.status !== 'passed') console.log(`FAIL visual ${pair(entry)}: ${v.error}`);
    }
  }
  // Extra audit captures: TutorialPanel overview/task view in one framework, and the docs page at 200 % text / 1280 px.
  if (!options.slice) {
    const first = selected.find(f => registry.some(r => r.framework === f && r.componentId === 'tutorial-panel' && r.status === 'playable'));
    // TutorialPanel overview/task view (React, Solid) and Vue Resize expanded, in addition to the audit set.
    for (const [fw, id] of [['react', 'tutorial-panel'], ['solid', 'tutorial-panel'], ['vue', 'resize']].filter(([f]) => selected.includes(f))) {
      const e = registry.find(r => r.framework === fw && r.componentId === id && r.exampleId === 'default' && r.status === 'playable'); if (!e) continue;
      const v = await visualOf(e); visual.push(v); if (v.status !== 'passed') console.log(`FAIL visual ${pair(v)}: ${v.error}`);
    }
    // BottomSheet open state (run-1 backdrop stacking finding) in Solid, Qwik and Svelte.
    for (const fw of ['solid', 'qwik', 'svelte'].filter(f => selected.includes(f))) { const e = registry.find(r => r.framework === fw && r.componentId === 'bottom-sheet' && r.exampleId === 'default' && r.status === 'playable'); if (!e) continue; const v = await visualOf(e); visual.push(v); if (v.status !== 'passed') console.log(`FAIL visual ${pair(v)}: ${v.error}`); }
    for (const id of ['button', 'accordion']) if (first) { const t = await unit('text200', `${first}/${id}`, rowsOf(first, [id]), key => captureText200({ browser, browserName, origin: server.origin, framework: first, componentId: id, evidence, site, unit: key })); text200.push(t); console.log(`[text-200 ${first}/${id}] page overflow ${t.pageOverflowPx}px ${JSON.stringify(t.overflowing ?? [])}${from(t)}`); }
  }
} finally { await browser.close(); await server.close(); }
// Stored even when the run fails, so the next attempt only repeats what did not pass.
if (ledger) {
  await mkdir(dirname(ledgerPath), { recursive: true });
  await writeFile(ledgerPath, closeLedger(ledger, { traceOf: server.traceOf, unattributed: server.unattributed(), provenance: { sourceSha: process.env.GITHUB_SHA ?? null, runId: process.env.GITHUB_RUN_ID ?? null, passedAt: new Date().toISOString() } }));
}

results.sort((a, b) => pair(a).localeCompare(pair(b)));
const problems = [...verdict(planned, results), ...shell.filter(s => s.status !== 'passed').map(s => `shell ${s.framework}: ${s.error}`), ...visual.filter(v => v.status !== 'passed').map(v => `visual ${pair(v)}: ${v.error}`)];
if (!options.slice && !shell.length) problems.push('no shell proof ran');
const passed = results.filter(r => r.status === 'passed').length;
const summary = { planned: planned.length, passed, failed: results.length - passed, playable: results.filter(r => r.entryStatus === 'playable').length, interactive: results.filter(r => r.classification === 'interactive' && r.status === 'passed').length, static: results.filter(r => r.classification === 'static' && r.status === 'passed').length, shellPassed: shell.filter(s => s.status === 'passed').length, shell: shell.length, visualPassed: visual.filter(v => v.status === 'passed').length, visual: visual.length };
await finish(problems.length ? 'failed' : 'passed', { summary, ...(ledger ? { reuse: { ledger: options.reuse, ...reuse, unattributedRequests: Object.keys(server.unattributed()).length } } : {}), problems, shell, visual, text200, results });
console.log(`\n${browserName}${label}: ${passed}/${planned.length} rows passed (${summary.interactive} interactive, ${summary.static} static); shell ${summary.shellPassed}/${summary.shell}; visual ${summary.visualPassed}/${summary.visual}.${ledger ? ` Reused ${reuse.reused} unit(s), ran ${reuse.ran}.` : ''} Results: ${resultPath}`);
if (problems.length) { console.error(`\n${problems.length} problem(s):\n  ${problems.join('\n  ')}`); process.exit(1); }
