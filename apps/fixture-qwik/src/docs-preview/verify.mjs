import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runAcceptance } from '../../../../tools/docs-previews/native-acceptance.mjs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const interactive = new Set(JSON.parse(read('../../../docs/demo-acceptance.json')).items.filter(item => item.classification === 'interactive').map(item => item.componentId));
const handledByBrowser = new Set(['skip-link', 'link', 'main-menu', 'tab-bar', 'critical-alert', 'accessible-media', 'favicon', 'image']);
const manifest = JSON.parse(read('../../dist/docs-preview/q-manifest.json'));
const isEventHandler = symbol => ['eventHandler', 'jSXProp'].includes(manifest.symbols[symbol]?.ctxKind);
const loadedSymbols = new WeakMap();

await runAcceptance({
  framework: 'qwik',
  only: process.argv.slice(2),
  async prepare(page) {
    const symbols = [];
    loadedSymbols.set(page, symbols);
    await page.exposeFunction('reportQwikSymbol', symbol => { symbols.push(symbol); });
    await page.addInitScript(() => document.addEventListener('qsymbol', event => window.reportQwikSymbol(event.detail.symbol)));
  },
  async inspect({ componentId, page, action }) {
    const html = read(`../../dist/docs-preview/${componentId}/default/index.html`);
    assert.match(html, /q:container="paused"/, 'the page arrives rendered and paused');
    assert.doesNotMatch(html, /<script[^>]+src=/, 'no script renders the page in the browser');
    const symbols = loadedSymbols.get(page.top), before = symbols.length;
    await action();
    if (!interactive.has(componentId) || handledByBrowser.has(componentId)) return;
    assert.ok(symbols.slice(before).some(isEventHandler), 'the interaction loads its event handler');
  },
});
