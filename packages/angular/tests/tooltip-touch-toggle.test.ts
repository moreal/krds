import { TestBed } from '@angular/core/testing';
import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { Tooltip } from '../src/lib/components/tooltip/tooltip';
const settle = () => new Promise(resolve => setTimeout(resolve, 20));

// KRDS component_08_05 L1203-1206, L1239-1246: a click toggles the tooltip only on a touch interface; a mouse shows it on hover and hides it on leave.
test('Tooltip with touchToggle stays open when a mouse clicks its trigger, and a touch tap toggles it', async () => {
  await page.viewport(1280, 800);
  const fixture = TestBed.createComponent(Tooltip);
  for (const [name, value] of Object.entries({ touchToggle: true, text: '신청 도움말을 엽니다', triggerLabel: '신청 도움말', triggerId: 'help-trigger', textId: 'help-tooltip' })) fixture.componentRef.setInput(name, value);
  fixture.autoDetectChanges(); fixture.detectChanges(); document.body.append(fixture.nativeElement);
  const host = fixture.nativeElement as HTMLElement, trigger = host.querySelector('button')!, popup = host.querySelector<HTMLElement>('[role="tooltip"]')!;
  const tap = async () => { trigger.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', bubbles: true, composed: true })); trigger.click(); await fixture.whenStable(); await settle(); };
  try {
    await userEvent.click(trigger); await fixture.whenStable(); await settle();
    expect(popup.hidden, 'a mouse click after hovering').toBe(false);
    await tap();
    expect(popup.hidden, 'a touch tap').toBe(true);
    await tap();
    expect(popup.hidden, 'a second touch tap').toBe(false);
  } finally { fixture.destroy(); host.remove(); }
});
