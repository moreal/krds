import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import { resolve } from 'node:path';
import { chromium } from '@playwright/test';
import { loadDefinitions } from '../../../tools/docs-previews/assemble.mjs';
import { compareResults, snapshotWithDialogsLast } from './native-previews/parity.mjs';
import { exercise, needsClock } from './native-previews/scenarios.mjs';
import { serve } from './native-previews/server.mjs';

const REFERENCE = 'react';
const WIDTHS = [1000, 390];
const site = resolve(import.meta.dirname, '..'), root = resolve(site, '../..');
const evidence = resolve(site, 'test-results/native-previews-parity');
const filters = process.argv.slice(2);

const acceptance = new Map(JSON.parse(await readFile(resolve(site, 'demo-acceptance.json'))).items.map(item => [item.acceptanceId, item]));
const definitions = loadDefinitions({ root }).demos.filter(demo => demo.status === 'playable');
const frameworks = [REFERENCE, ...new Set(definitions.map(demo => demo.framework).filter(framework => framework !== REFERENCE))];
const demoIds = [...new Set(definitions.map(demo => `${demo.componentId}/${demo.exampleId}`))]
  .filter(id => !filters.length || filters.includes(id.split('/')[0]));
if (!demoIds.length) { console.error(`No example matches ${filters.join(', ')}`); process.exit(1); }

await rm(evidence, { recursive: true, force: true });
await mkdir(evidence, { recursive: true });
const server = await serve(resolve(site, 'dist'));
const browser = await chromium.launch();
const comparer = await browser.newPage();

async function capture(page, demo, label, index, width) {
  const snapshot = snapshotWithDialogsLast(await page.locator('body').ariaSnapshot());
  const path = resolve(evidence, `${demo.componentId}.${demo.exampleId}.${width}.${index}.${demo.framework}.png`);
  const screenshot = await page.screenshot({ path, fullPage: true, caret: 'hide', animations: 'disabled' });
  return { label, snapshot, screenshot };
}

async function runDemo(context, demo, width) {
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    if (needsClock.has(demo.componentId)) { await page.emulateMedia({ reducedMotion: 'no-preference' }); await page.clock.install(); }
    const path = demo.framework === 'qwik' ? `${demo.componentId}/${demo.exampleId}/index.html` : `index.html?component=${demo.componentId}&example=${demo.exampleId}`;
    await page.goto(`${server.origin}/krds/previews/${demo.framework}/${path}`);
    await page.locator('[data-preview-ready]').waitFor({ state: 'attached' });
    await page.evaluate(() => document.fonts.ready);
    await new Promise(done => setTimeout(done, 250));
    const steps = [];
    const record = async label => {
      await new Promise(done => setTimeout(done, 100));
      steps.push(await capture(page, demo, label, steps.length + 1, width));
    };
    await record('first screen');
    const scenario = demo.exampleId === 'default' ? demo.componentId : `${demo.componentId}/${demo.exampleId}`;
    await exercise(page, scenario, {
      acceptance: acceptance.get(demo.acceptanceId),
      changed: () => record('after the main action'),
      submitted: () => record('after submitting the form'),
    });
    await record('at the end');
    return { steps, hash: new URL(page.url()).hash, errors };
  } catch (error) {
    return { failure: error.message };
  } finally { await page.close(); }
}

const problems = [];
const queue = WIDTHS.flatMap(width => demoIds.map(id => ({ width, id })));
async function worker() {
  const contexts = new Map();
  for (const width of WIDTHS) contexts.set(width, await browser.newContext({ viewport: { width, height: 800 }, locale: 'ko-KR', timezoneId: 'Asia/Seoul', reducedMotion: 'reduce' }));
  for (let job; (job = queue.shift());) {
    const { width, id } = job, context = contexts.get(width);
    const demos = new Map(definitions.filter(demo => `${demo.componentId}/${demo.exampleId}` === id).map(demo => [demo.framework, demo]));
    const missing = width !== WIDTHS[0] ? [] : frameworks.filter(framework => !demos.has(framework));
    if (missing.length) problems.push(`${id}: no playable example in ${missing.join(', ')}`);
    if (!demos.has(REFERENCE)) continue;
    const reference = await runDemo(context, demos.get(REFERENCE), width);
    if (reference.failure) { problems.push(`${id} ${width}px ${REFERENCE}: ${reference.failure}`); continue; }
    for (const framework of frameworks.slice(1)) {
      if (!demos.has(framework)) continue;
      const result = await runDemo(context, demos.get(framework), width);
      for (const problem of await compareResults(comparer, reference, result)) problems.push(`${id} ${width}px ${framework}: ${problem}`);
    }
  }
  for (const context of contexts.values()) await context.close();
}
try { await Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, worker)); }
finally { await browser.close(); await server.close(); }

await writeFile(resolve(evidence, 'problems.json'), JSON.stringify(problems, null, 2) + '\n');
if (problems.length) {
  console.error(`${problems.length} example results differ from ${REFERENCE}. Screenshots: ${evidence}\n\n${problems.sort().join('\n\n')}`);
  process.exit(1);
}
console.log(`${demoIds.length} examples have the same result in ${frameworks.join(', ')} at ${WIDTHS.join(' and ')} pixels.`);
