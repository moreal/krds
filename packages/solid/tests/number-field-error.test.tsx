import { render } from '@solidjs/web';
import { afterEach, expect, test } from 'vitest';
import { QuantityToggle, RangeSlider } from '../src';
const cleanup: (() => void)[] = [];
afterEach(() => { for (const c of cleanup.splice(0)) c(); });
const nodes = (root: ParentNode) => [root.querySelector('input[type="range"]')!, root.querySelector('[role="group"]')!];
const described = (root: ParentNode) => nodes(root).map(node => node.getAttribute('aria-describedby'));
async function mounted(props: { helpId: string; errorId: string; invalid?: boolean }) {
  const host = document.createElement('div'); document.body.append(host);
  const dispose = render(() => <><RangeSlider label="음량" {...props}/><QuantityToggle label="수량" {...props}/></>, host);
  cleanup.push(() => { dispose(); host.remove(); }); return host;
}

test('an invalid RangeSlider or QuantityToggle is described by its error', async () => {
  const calm = await mounted({ helpId: 'help', errorId: 'error' });
  expect(described(calm)).toEqual(['help', 'help']);
  expect(nodes(calm)[0].getAttribute('aria-invalid')).toBeNull();
  const wrong = await mounted({ helpId: 'help', errorId: 'error', invalid: true });
  expect(described(wrong)).toEqual(['help error', 'help error']);
  expect(nodes(wrong)[0].getAttribute('aria-invalid')).toBe('true');
});
