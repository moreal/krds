import { TestBed } from '@angular/core/testing';
import { expect, test } from 'vitest';
import { QuantityToggle } from '../src/lib/components/quantity-toggle/quantity-toggle';
import { RangeSlider } from '../src/lib/components/range-slider/range-slider';
const nodes = (root: ParentNode) => [root.querySelector('input[type="range"]')!, root.querySelector('[role="group"]')!];
const described = (root: ParentNode) => nodes(root).map(node => node.getAttribute('aria-describedby'));
async function mounted(props: { helpId: string; errorId: string; invalid?: boolean }) {
  const host = document.createElement('div');
  for (const [component, label] of [[RangeSlider, '음량'], [QuantityToggle, '수량']] as const) {
    const fixture = TestBed.createComponent<RangeSlider | QuantityToggle>(component);
    for (const [name, value] of Object.entries({ label, ...props })) fixture.componentRef.setInput(name, value);
    fixture.detectChanges(); host.append(fixture.nativeElement);
  }
  return host;
}

test('an invalid RangeSlider or QuantityToggle is described by its error', async () => {
  const calm = await mounted({ helpId: 'help', errorId: 'error' });
  expect(described(calm)).toEqual(['help', 'help']);
  expect(nodes(calm)[0].getAttribute('aria-invalid')).toBeNull();
  const wrong = await mounted({ helpId: 'help', errorId: 'error', invalid: true });
  expect(described(wrong)).toEqual(['help error', 'help error']);
  expect(nodes(wrong)[0].getAttribute('aria-invalid')).toBe('true');
});
