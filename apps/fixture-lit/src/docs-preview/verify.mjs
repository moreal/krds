import assert from 'node:assert/strict';
import { runAcceptance } from '../../../../tools/docs-previews/native-acceptance.mjs';

const trackExampleGlobalListeners = () => {
  const live = [], { addEventListener, removeEventListener } = EventTarget.prototype;
  const forget = (target, type, listener) => {
    const index = live.findIndex(entry => entry.target === target && entry.type === type && entry.listener === listener);
    if (index >= 0) live.splice(index, 1);
  };
  EventTarget.prototype.addEventListener = function (type, listener, options) {
    const target = this ?? window, fromExample = new Error().stack.includes('/krds/previews/');
    if (fromExample && (target === window || target === document) && !options?.once) {
      live.push({ target, type, listener });
      options?.signal?.addEventListener('abort', () => forget(target, type, listener), { once: true });
    }
    return addEventListener.call(target, type, listener, options);
  };
  EventTarget.prototype.removeEventListener = function (type, listener, options) {
    forget(this ?? window, type, listener);
    return removeEventListener.call(this ?? window, type, listener, options);
  };
  window.liveGlobalListeners = () => live.map(entry => entry.type);
};

await runAcceptance({
  framework: 'lit',
  only: process.argv.slice(2),
  prepare: page => page.addInitScript(trackExampleGlobalListeners),
  async inspect({ page, action }) {
    await action();
    assert.notEqual((await page.evaluate(() => window.liveGlobalListeners())).length, 0, 'listeners are being tracked');
    await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
    assert.equal(await page.locator('#preview-root > *').count(), 0, 'the example is removed when the page goes away');
    assert.deepEqual(await page.evaluate(() => window.liveGlobalListeners()), [], 'the example leaves no window or document listener behind');
  },
});
