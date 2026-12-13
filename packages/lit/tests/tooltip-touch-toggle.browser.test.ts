import { afterEach, expect, test } from 'vitest';
import { registerKrdsElements } from '../src/index';
registerKrdsElements(customElements);
const cleanup: (() => void)[] = [];
afterEach(() => { for (const callback of cleanup.splice(0)) callback(); });
type Host = HTMLElement & { updateComplete: Promise<unknown>; [key: string]: unknown };
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// KRDS component_08_05 L1203-1206, L1239-1246: a click toggles the tooltip only on a touch interface; a mouse shows it on hover and hides it on leave.
test('Tooltip with touchToggle opens on mouse hover and on keyboard focus, stays open when a mouse clicks, and a touch tap toggles it', async () => {
  const tooltip = document.createElement('krds-tooltip') as Host;
  Object.assign(tooltip, { touchToggle: true, text: '설명', triggerLabel: '정보', triggerId: 'touch-hover-trigger', textId: 'touch-hover-text' });
  Object.assign(tooltip.style, { position: 'fixed', right: '0', bottom: '0' });
  document.body.append(tooltip); cleanup.push(() => tooltip.remove());
  await tooltip.updateComplete;
  const root = tooltip.shadowRoot!.querySelector<HTMLElement>('[data-krds-part="root"]')!, trigger = tooltip.shadowRoot!.querySelector('button')!, popup = tooltip.shadowRoot!.querySelector<HTMLElement>('[role="tooltip"]')!;
  const settle = async () => { await tooltip.updateComplete; return popup.hidden; };

  root.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }));
  expect(await settle()).toBe(false);
  trigger.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'mouse', bubbles: true, composed: true }));
  trigger.focus(); trigger.click();
  expect(await settle(), 'a mouse click after hovering').toBe(false);
  trigger.blur(); await wait(0);
  root.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' }));
  await wait(200);
  expect(await settle()).toBe(true);

  trigger.focus();
  expect(await settle()).toBe(false);
  trigger.blur(); await wait(0);
  expect(await settle()).toBe(true);

  root.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'touch' }));
  expect(await settle()).toBe(true);
  trigger.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', bubbles: true, composed: true }));
  root.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'touch' }));
  trigger.focus(); trigger.click();
  expect(await settle()).toBe(false);
  await wait(200);
  expect(await settle()).toBe(false);
  trigger.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', bubbles: true, composed: true }));
  trigger.click();
  expect(await settle(), 'a second touch tap').toBe(true);
});
