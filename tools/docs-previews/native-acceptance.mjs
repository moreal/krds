import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { availableParallelism } from 'node:os';
import { extname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium, expect } from '@playwright/test';
import { clockedComponents, scenarios } from './acceptance-scenarios.mjs';

const root = resolve(import.meta.dirname, '../..');
const SANDBOX = 'allow-scripts allow-same-origin';
const PARENT_PATH = '/preview-parent.html';
const MISSING_IMAGE = 'local-assets/intentional-missing-image.svg';
/** Chromium keeps a frame from taking focus until the reader uses it, so a sheet that starts open logs this. */
const FOCUS_POLICY = /focus-without-user-activation/;
const UNKNOWN_EXAMPLES = [['splash-screen', 'default'], ['unknown', 'default'], ['button', 'unknown']];
const VIEWPORT = { width: 1100, height: 900 };
const contentTypes = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.wav': 'audio/wav' };

const parentHtml = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>예제 미리보기</title><style>body{margin:0}iframe{display:block;border:0;width:${VIEWPORT.width}px;height:${VIEWPORT.height - 40}px}</style></head><body>
<iframe title="예제" sandbox="${SANDBOX}"></iframe><p id="exit" tabindex="-1">예제 다음</p><script>
const frame=document.querySelector('iframe'),src=new URL(new URLSearchParams(location.search).get('src'),location.origin);window.messages=[];
addEventListener('message',event=>{if(event.origin!==location.origin||event.source!==frame.contentWindow)return;const message=event.data;messages.push(message);
if(message.type==='ready')frame.contentWindow.postMessage({...message,type:'init',presentation:{colorMode:'light',reducedMotion:false}},location.origin);
if(message.type==='return-focus')document.getElementById('exit').focus();});
frame.src=src.href;</script></body></html>`;

async function serve(artifact, base) {
  const server = createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (path === PARENT_PATH) { response.setHeader('content-type', contentTypes['.html']); response.end(parentHtml); return; }
    const file = resolve(artifact, path.slice(base.length) || 'index.html');
    if (!path.startsWith(base) || !file.startsWith(`${artifact}/`) || !existsSync(file)) { response.writeHead(404).end(); return; }
    response.setHeader('content-type', contentTypes[extname(file)] ?? 'application/octet-stream');
    response.end(readFileSync(file));
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  return { origin: `http://127.0.0.1:${server.address().port}`, close: () => new Promise(done => server.close(done)) };
}

const FRAME_MEMBERS = ['getByRole', 'getByText', 'getByLabel', 'locator', 'evaluate', 'url'];
const frameView = (page, frame) => new Proxy(page, {
  get(target, key) {
    if (key === 'top') return page;
    const source = FRAME_MEMBERS.includes(key) ? frame : target;
    return typeof source[key] === 'function' ? source[key].bind(source) : source[key];
  },
});

const readState = page => page.evaluate(() => {
  const state = [];
  const walk = node => {
    if (node.nodeType === Node.TEXT_NODE) { if (node.textContent.trim()) state.push(node.textContent.trim()); return; }
    if (node.nodeType !== Node.ELEMENT_NODE || ['STYLE', 'SCRIPT', 'TEMPLATE'].includes(node.tagName)) return;
    if (node.matches('input,select,textarea')) state.push(`${node.name}=${node.value},${node.checked}`);
    for (const name of ['aria-checked', 'aria-selected', 'aria-pressed', 'aria-expanded', 'aria-valuenow', 'aria-current', 'open']) if (node.hasAttribute(name)) state.push(`${name}=${node.getAttribute(name)}`);
    for (const child of node.shadowRoot?.childNodes ?? []) walk(child);
    for (const child of node.childNodes) walk(child);
  };
  walk(document.body);
  return state;
});

const findHostProblems = page => page.evaluate(() => {
  const problems = [], ids = new Set();
  for (const { id } of document.querySelectorAll('[id]')) { if (ids.has(id)) problems.push(`duplicate id ${id}`); ids.add(id); }
  for (const control of document.querySelectorAll('button')) if (!control.closest('[data-krds-component]')) problems.push(`raw button ${control.textContent.trim()}`);
  for (const result of document.querySelectorAll('output')) if (result.querySelector('button, krds-button')) problems.push('a button inside the result');
  return problems;
});

/**
 * Runs the shared scenarios on one framework's built previews.
 * `prepare(page)` runs before the first load. `inspect({ componentId, page, action, reload })` replaces the plain run of the scenario, for checks only that framework has.
 */
export async function runAcceptance({ framework, only = [], prepare, inspect = ({ action }) => action() }) {
  const artifact = resolve(root, `apps/fixture-${framework}/dist/docs-preview`), base = `/krds/previews/${framework}/`;
  const evidence = resolve(root, `apps/fixture-${framework}/test-results/docs-preview`);
  mkdirSync(evidence, { recursive: true });
  const acceptance = JSON.parse(readFileSync(resolve(root, 'apps/docs/demo-acceptance.json'), 'utf8')).items;
  const definitions = JSON.parse(readFileSync(resolve(root, `apps/fixture-${framework}/src/docs-preview/definitions.json`), 'utf8')).demos.filter(demo => demo.exampleId === 'default');
  const acceptanceIds = acceptance.map(item => item.acceptanceId).sort();
  assert.deepEqual(definitions.map(demo => demo.acceptanceId).sort(), acceptanceIds, 'every acceptance item has a definition');
  assert.deepEqual(acceptance.filter(item => !scenarios[item.componentId]).map(item => item.acceptanceId), [], 'every acceptance item has a scenario');

  const entryPath = componentId => existsSync(resolve(artifact, componentId, 'default/index.html')) ? `${base}${componentId}/default/index.html` : `${base}index.html`;
  const server = await serve(artifact, base);
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const results = [];

  async function open(page, componentId) {
    const token = crypto.randomUUID().replaceAll('-', ''), identity = { version: 1, framework, componentId, exampleId: 'default', token };
    const query = new URLSearchParams({ component: componentId, example: 'default', ...identity });
    await page.goto(`${server.origin}${PARENT_PATH}?src=${encodeURIComponent(`${entryPath(componentId)}?${query}`)}`);
    const frame = await (await page.locator('iframe').elementHandle()).contentFrame();
    const view = frameView(page, frame), messages = () => page.evaluate(() => window.messages);
    await expect(view.locator('[data-preview-return]')).toBeVisible();
    await expect.poll(async () => (await messages()).filter(message => message.type === 'size').some(message => message.height > 0)).toBe(true);
    for (const message of await messages()) assert.deepEqual({ ...identity, ...message }, message, 'every message carries the preview identity');
    assert.deepEqual((await messages()).filter(message => message.type === 'error'), []);
    return view;
  }

  async function run({ componentId, acceptanceId }) {
    const page = await browser.newPage({ viewport: VIEWPORT, locale: 'ko-KR' });
    page.setDefaultTimeout(5000);
    const problems = [], missingImage = componentId === 'image' ? `${server.origin}${base}${MISSING_IMAGE}` : null;
    page.on('pageerror', error => problems.push(`page error: ${error.message}`));
    page.on('console', message => { if (message.type() === 'error' && message.location().url !== missingImage && !FOCUS_POLICY.test(message.text())) problems.push(`console: ${message.text()}`); });
    page.on('response', response => { if (response.status() >= 400 && response.url() !== missingImage) problems.push(`${response.status()} ${response.url()}`); });
    page.on('request', request => { if (!/^(data|blob|about):/.test(request.url()) && !request.url().startsWith(server.origin)) problems.push(`external request ${request.url()}`); });
    const shot = name => page.screenshot({ path: resolve(evidence, `${name}.png`), fullPage: true });
    try {
      await prepare?.(page);
      if (clockedComponents.has(componentId)) await page.clock.install();
      let view = await open(page, componentId);
      const initial = await readState(view);
      const action = async () => {
        await scenarios[componentId]({ page: view, shot, part: name => view.locator(`[data-krds-component="${componentId}"][data-krds-part="${name}"]`) });
        assert.deepEqual(await findHostProblems(view), []);
        await shot(`${componentId}-outcome`);
      };
      await inspect({ componentId, page: view, action, reload: async () => { view = await open(page, componentId); return view; } });
      view = await open(page, componentId);
      assert.deepEqual(await readState(view), initial, 'a reload restores the first state');
      await view.locator('[data-preview-return]').evaluate(element => element.click());
      await expect(page.locator('#exit')).toBeFocused();
      assert.deepEqual(problems, []);
      results.push({ componentId, acceptanceId, status: 'passed' });
    } catch (error) {
      results.push({ componentId, acceptanceId, status: 'failed', error: error.message, problems });
      console.log(`FAIL ${componentId}: ${error.message.slice(0, 700)}${problems.length ? `\n${problems.join('\n')}` : ''}`);
      await shot(`${componentId}-failure`).catch(() => {});
    } finally { await page.close(); }
  }

  async function rejectUnknownExamples() {
    const page = await browser.newPage();
    for (const [component, example] of UNKNOWN_EXAMPLES) {
      const query = new URLSearchParams({ component, example, version: 1, framework, componentId: component, exampleId: example, token: crypto.randomUUID().replaceAll('-', '') });
      await page.goto(`${server.origin}${PARENT_PATH}?src=${encodeURIComponent(`${base}index.html?${query}`)}`);
      await expect(page.frameLocator('iframe').locator('body')).toContainText('지원하지 않는 예제입니다.');
      assert.equal(await page.frameLocator('iframe').locator('[data-krds-component]').count(), 0);
      assert.deepEqual((await page.evaluate(() => window.messages)).filter(message => message.type === 'ready'), []);
    }
    await page.close();
  }

  const queue = acceptance.filter(item => !only.length || only.includes(item.componentId));
  const worker = async () => { for (let item; (item = queue.shift());) await run(item); };
  try {
    await Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, worker));
    if (!only.length && existsSync(resolve(artifact, 'index.html'))) await rejectUnknownExamples();
  } finally { await browser.close(); await server.close(); }
  const passed = results.filter(result => result.status === 'passed').length;
  const manifestSha256 = createHash('sha256').update(readFileSync(resolve(artifact, 'artifact-manifest.json'))).digest('hex');
  writeFileSync(resolve(evidence, 'results.json'), JSON.stringify({ framework, manifestSha256, passed, total: results.length, results }, null, 2) + '\n');
  console.log(`${passed}/${results.length} ${framework} examples passed the shared acceptance scenarios.`);
  if (!results.length || passed !== results.length) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [framework, ...only] = process.argv.slice(2);
  await runAcceptance({ framework, only });
}
