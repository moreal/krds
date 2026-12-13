import { afterEach, expect, test } from 'vitest';
import { userEvent } from 'vitest/browser';
import { mount, unmount, tick } from 'svelte';
import { Tooltip } from '../src/lib/index';
const cleanup: (() => unknown)[] = [];
afterEach(async () => { for (const callback of cleanup.splice(0)) await callback(); });
const settle = async () => { await tick(); await new Promise(resolve => setTimeout(resolve, 20)); };

// KRDS component_08_05 L1203-1206, L1239-1246: a click toggles the tooltip only on a touch interface; a mouse shows it on hover and hides it on leave.
test('Tooltip with touchToggle stays open when a mouse clicks its trigger, and a touch tap toggles it', async () => {
  const host = document.createElement('div'); document.body.append(host);
  const app = mount(Tooltip, { target: host, props: { touchToggle: true, text: '신청 도움말을 엽니다', triggerLabel: '신청 도움말', triggerId: 'help-trigger', textId: 'help-tooltip' } });
  cleanup.push(async () => { await unmount(app); host.remove(); }); await tick();
  const trigger = host.querySelector('button')!, popup = host.querySelector<HTMLElement>('[role="tooltip"]')!;
  const tap = async () => { trigger.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', bubbles: true, composed: true })); trigger.click(); await settle(); };
  await userEvent.click(trigger); await settle();
  expect(popup.hidden, 'a mouse click after hovering').toBe(false);
  await tap();
  expect(popup.hidden, 'a touch tap').toBe(true);
  await tap();
  expect(popup.hidden, 'a second touch tap').toBe(false);
});
