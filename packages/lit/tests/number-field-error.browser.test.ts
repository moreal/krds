import { afterEach, expect, test } from 'vitest';
import { registerKrdsElements } from '../src/index';
registerKrdsElements(customElements);
const cleanup: (() => void)[] = [];
afterEach(() => { for (const c of cleanup.splice(0)) c(); });
async function mounted(tag: string, selector: string, props: { hint: string; error?: string; invalid?: boolean }) {
  const host = document.createElement(tag) as HTMLElement & { updateComplete: Promise<unknown> };
  Object.assign(host, { label: '수량', ...props }); document.body.append(host); cleanup.push(() => host.remove()); await host.updateComplete;
  const node = host.shadowRoot!.querySelector(selector)!;
  const ids = (node.getAttribute('aria-describedby') ?? '').split(' ');
  return { invalid: node.getAttribute('aria-invalid'), description: ids.map(id => host.shadowRoot!.getElementById(id)?.textContent?.trim()) };
}
test('an invalid RangeSlider or QuantityToggle is described by its error', async () => {
  for (const [tag, selector] of [['krds-range-slider', 'input[type="range"]'], ['krds-quantity-toggle', '[role="group"]']]) {
    expect((await mounted(tag, selector, { hint: '도움말' })).description).toEqual(['도움말']);
    expect((await mounted(tag, selector, { hint: '도움말', error: '오류', invalid: true })).description).toEqual(['도움말', '오류']);
  }
  expect((await mounted('krds-range-slider', 'input[type="range"]', { hint: '도움말', error: '오류', invalid: true })).invalid).toBe('true');
});
