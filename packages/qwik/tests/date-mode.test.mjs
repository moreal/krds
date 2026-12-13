import '../../../tools/testing/browser-cache-preload.mjs';
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { chromium } from 'playwright';

// The component mounts on the client: Qwik serializes a boundary's context into the paused page only for a dynamic
// descendant, so a host boundary around a server-rendered static component is not found after resume.
const config = resolve(import.meta.dirname, 'date-mode/vite.config.mjs');
let out, server, origin, browser;
before(async () => {
  out = await mkdtemp(join(tmpdir(), 'krds-qwik-date-mode-'));
  process.env.KRDS_QWIK_DATE_MODE_OUT = out;
  await build({ configFile: config });
  await build({ configFile: config, build: { ssr: resolve(import.meta.dirname, 'date-mode/entry.ssr.tsx') } });
  const { render } = await import(pathToFileURL(join(out, 'server/entry.ssr.js')).href);
  server = createServer(async (request, response) => {
    const path = new URL(request.url, 'http://127.0.0.1').pathname;
    try {
      if (path.endsWith('.html')) { response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end((await render(path.slice(1, -5))).html); return; }
      if (path.includes('..')) { response.writeHead(403).end(); return; }
      response.writeHead(200, { 'content-type': extname(path) === '.js' ? 'text/javascript' : 'application/octet-stream' }).end(await readFile(join(out, 'client', path)));
    } catch { response.writeHead(404).end(); }
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); await new Promise(done => server ? server.close(done) : done()); if (out) await rm(out, { recursive: true, force: true }); });

for (const name of ['Calendar', 'DateInput']) for (const [change, message] of [['single-to-range', /date mode/], ['uncontrolled-to-controlled', /controlled mode/i], ['controlled-to-uncontrolled', /controlled mode/i]])
  test(`${name}: a ${change.replaceAll('-', ' ')} change after mount reaches useErrorBoundary as a TypeError and the component stops rendering`, async () => {
    const context = await browser.newContext({ locale: 'ko-KR' }), page = await context.newPage();
    try {
      await page.goto(`${origin}/${name}.${change}.html`); await page.waitForLoadState('networkidle');
      await page.locator('#show').dispatchEvent('click'); await page.locator('[data-krds-part="root"]:visible').waitFor({ timeout: 5000 });
      await page.locator('#change').dispatchEvent('click');
      const error = page.getByTestId('error'); await error.waitFor({ timeout: 5000 });
      const text = await error.textContent();
      assert.match(text, /^TypeError: /); assert.match(text, message);
      assert.equal(await page.locator('[data-krds-part="root"]:visible').count(), 0);
    } finally { await context.close(); }
  });
