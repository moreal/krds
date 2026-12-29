import '../../../../tools/testing/browser-cache-preload.mjs';
import { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { build } from 'vite';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const config = resolve(import.meta.dirname, 'vite.config.mjs');
let out, server;
export let origin, browser;
before(async () => {
  out = await mkdtemp(join(tmpdir(), 'krds-qwik-resume-'));
  process.env.KRDS_QWIK_RESUME_OUT = out;
  await build({ configFile: config, mode: process.env.KRDS_DEV_BUILD ? 'development' : undefined });
  await build({ configFile: config, mode: process.env.KRDS_DEV_BUILD ? 'development' : undefined, build: { ssr: resolve(import.meta.dirname, 'entry.ssr.tsx') } });
  const { render } = await import(pathToFileURL(join(out, 'server/entry.ssr.js')).href);
  server = createServer(async (request, response) => {
    const path = new URL(request.url, 'http://127.0.0.1').pathname;
    try {
      if (path.endsWith('.html')) {
        const html = (await render(path.slice(1, -5))).html, split = new URL(request.url, 'http://127.0.0.1').searchParams.has('stall') ? html.indexOf('</figure>') + 9 : -1;
        response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
        if (split > 8) { response.write(html.slice(0, split)); await new Promise(done => setTimeout(done, 700)); }
        response.end(split > 8 ? html.slice(split) : html); return;
      }
      if (path.includes('..')) { response.writeHead(403).end(); return; }
      response.writeHead(200, { 'content-type': extname(path) === '.js' ? 'text/javascript' : 'application/octet-stream' }).end(await readFile(join(out, 'client', path)));
    } catch { if (!response.headersSent) response.writeHead(404); response.end(); }
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); await new Promise(done => server ? server.close(done) : done()); if (out) await rm(out, { recursive: true, force: true }); });

export async function open(id, { clock = false, reducedMotion = 'reduce', width = 1000 } = {}) {
  const context = await browser.newContext({ locale: 'ko-KR', reducedMotion, viewport: { width, height: 800 } }), page = await context.newPage(), errors = [];
  page.on('pageerror', error => errors.push(String(error))); page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  if (clock) await page.clock.install();
  const response = await page.goto(`${origin}/${id}.html`);
  assert.match(await response.text(), /q:container="paused"/);
  await page.waitForLoadState('networkidle');
  return { page, errors, close: () => context.close() };
}
export const poll = async (read, expected, label) => { let value; for (let i = 0; i < 150; i++) { value = await read(); if (value === expected) return; await new Promise(done => setTimeout(done, 20)); } assert.equal(value, expected, label); };
export async function openDelayed(id, delay = 300) {
  const context = await browser.newContext({ locale: 'ko-KR', reducedMotion: 'reduce', viewport: { width: 1000, height: 800 } }), page = await context.newPage(), errors = [];
  page.on('pageerror', error => errors.push(String(error))); page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.route(url => new URL(url).pathname.startsWith('/build/'), async route => { await new Promise(done => setTimeout(done, delay)); await route.fallback(); });
  await page.goto(`${origin}/${id}.html`, { waitUntil: 'domcontentloaded' });
  return { page, errors, close: () => context.close() };
}
export const settled = async page => { await page.waitForLoadState('networkidle'); await page.evaluate(() => new Promise(done => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(done)), 150))); };
export const control = (page, name) => page.locator(`[data-krds-component="${name}"][data-krds-part="control"]`);
export const root = (page, name) => page.locator(`[data-krds-component="${name}"][data-krds-part="root"]`);
export const part = (page, component, name) => page.locator(`[data-krds-component="${component}"][data-krds-part="${name}"]`);
export async function openNarrow(id) {
  const context = await browser.newContext({ locale: 'ko-KR', reducedMotion: 'reduce', viewport: { width: 375, height: 800 } }), page = await context.newPage(), errors = [];
  page.on('pageerror', error => errors.push(String(error))); page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto(`${origin}/${id}.html`); await page.waitForLoadState('networkidle');
  return { page, errors, close: () => context.close() };
}
export const field = (page, name, label) => page.locator(`[data-krds-component="${name}"][data-krds-part="root"]`).filter({ hasText: label }).locator('[data-krds-part="control"]');
export const hostState = page => page.locator('#host-state').textContent();
