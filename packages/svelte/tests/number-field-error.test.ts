import { mount, tick, unmount } from 'svelte';
import { afterEach, expect, test } from 'vitest';
import { QuantityToggle, RangeSlider } from '../src/lib/index';
const cleanup: (() => unknown)[] = [];
afterEach(async () => { for (const c of cleanup.splice(0)) await c(); });
const nodes = (root: ParentNode) => [root.querySelector('input[type="range"]')!, root.querySelector('[role="group"]')!];
const described = (root: ParentNode) => nodes(root).map(node => node.getAttribute('aria-describedby'));
async function mounted(props: { helpId: string; errorId: string; invalid?: boolean }) {
  const host = document.createElement('div'); document.body.append(host);
  const slider = mount(RangeSlider, { target: host, props: { label: '음량', ...props } }), quantity = mount(QuantityToggle, { target: host, props: { label: '수량', ...props } });
  cleanup.push(async () => { await unmount(slider); await unmount(quantity); host.remove(); }); await tick(); return host;
}

test('an invalid RangeSlider or QuantityToggle is described by its error', async () => {
  const calm = await mounted({ helpId: 'help', errorId: 'error' });
  expect(described(calm)).toEqual(['help', 'help']);
  expect(nodes(calm)[0].getAttribute('aria-invalid')).toBeNull();
  const wrong = await mounted({ helpId: 'help', errorId: 'error', invalid: true });
  expect(described(wrong)).toEqual(['help error', 'help error']);
  expect(nodes(wrong)[0].getAttribute('aria-invalid')).toBe('true');
});
