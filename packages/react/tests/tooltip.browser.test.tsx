import { afterEach, expect, test } from 'vitest';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import { Tooltip } from '../src/index';
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const cleanup: (() => void)[] = [];
afterEach(() => { for (const callback of cleanup.splice(0)) callback(); });
const placeAwayFromRestingPointer = (host: HTMLElement) => { host.style.padding = '100px'; };
function mount() { const host = document.createElement('div'); placeAwayFromRestingPointer(host); document.body.append(host); const root = createRoot(host, { onUncaughtError: () => {} }); cleanup.push(() => { act(() => root.unmount()); host.remove(); }); return { host, root }; }

// KRDS component_08_05 L1145-1156: every trigger needs its own functional name, not just the ⓘ glyph.
test('Tooltip rejects a default description trigger without a trigger label', async () => {
  for (const triggerLabel of [undefined, '', '   ']) {
    const { host, root } = mount();
    await expect(act(async () => root.render(<Tooltip text="신청 도움말을 엽니다" triggerLabel={triggerLabel} triggerId="help-trigger" textId="help-tooltip"/>))).rejects.toBeInstanceOf(TypeError);
    expect(host.querySelector('button')).toBeNull();
  }
});

test('Tooltip names the default description trigger by its trigger label', async () => {
  const { host, root } = mount();
  await act(async () => root.render(<Tooltip text="신청 도움말을 엽니다" triggerLabel="신청 도움말" triggerId="help-trigger" textId="help-tooltip"/>));
  expect(host.querySelector('button')!.getAttribute('aria-label')).toBe('신청 도움말');
});

// KRDS component_08_05 L1203-1206, L1239-1246: a click toggles the tooltip only on a touch interface; a mouse shows it on hover and hides it on leave.
test('Tooltip with touchToggle stays open when a mouse clicks its trigger, and a touch tap toggles it', async () => {
  const { host, root } = mount();
  await act(async () => root.render(<Tooltip touchToggle text="신청 도움말을 엽니다" triggerLabel="신청 도움말" triggerId="help-trigger" textId="help-tooltip"/>));
  const trigger = host.querySelector('button')!, popup = host.querySelector<HTMLElement>('[role="tooltip"]')!;
  const press = (pointerType: 'mouse' | 'touch') => act(async () => { trigger.dispatchEvent(new PointerEvent('pointerdown', { pointerType, bubbles: true, composed: true })); trigger.click(); });
  const tap = () => press('touch');
  await act(async () => trigger.focus());
  expect(popup.hidden, 'focused').toBe(false);
  await press('mouse');
  expect(popup.hidden, 'a mouse click after hovering').toBe(false);
  await tap();
  expect(popup.hidden, 'a touch tap').toBe(true);
  await tap();
  expect(popup.hidden, 'a second touch tap').toBe(false);
});

// KRDS component_08_05 L1034-1035: a tooltip runs from mouse, keyboard and pen; touch toggling is opt-in for a separate activation button.
test('Tooltip without touchToggle leaves a touch tap to the trigger', async () => {
  const { host, root } = mount();
  await act(async () => root.render(<Tooltip text="신청 도움말을 엽니다" triggerLabel="신청 도움말" triggerId="help-trigger" textId="help-tooltip"/>));
  const trigger = host.querySelector('button')!, popup = host.querySelector<HTMLElement>('[role="tooltip"]')!;
  const before = popup.hidden;
  await act(async () => { trigger.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', bubbles: true, composed: true })); trigger.click(); });
  expect(popup.hidden).toBe(before);
});
