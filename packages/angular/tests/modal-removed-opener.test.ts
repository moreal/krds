import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { Modal } from '../src/lib/components/modal/modal';

@Component({ selector: 'host-removed-opener', standalone: true, imports: [Modal], template: `<div id="opener-ancestor" tabindex="-1">
  @if (showTrigger()) { <button id="opener" (click)="showTrigger.set(false); dialog.openFrom($any($event.currentTarget))">열기</button> }</div>
  <krds-modal #dialog id="removed-opener-modal" title="확인"><p>내용</p></krds-modal>` })
class RemovedOpenerHost { readonly showTrigger = signal(true); }

test('a modal opened from a trigger the host removes in the same click returns focus to the trigger\'s remaining focusable ancestor', async () => {
  const fixture = TestBed.createComponent(RemovedOpenerHost); document.body.append(fixture.nativeElement);
  fixture.detectChanges(); await fixture.whenStable();
  try {
    document.getElementById('opener')!.click();
    await vi.waitFor(() => { fixture.detectChanges(); expect(document.querySelector('[role="dialog"]')).not.toBeNull(); });
    expect(document.getElementById('opener')).toBeNull();
    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => { fixture.detectChanges(); expect(document.querySelector('[role="dialog"]')).toBeNull(); });
    expect(document.activeElement).toBe(document.getElementById('opener-ancestor'));
  } finally { fixture.destroy(); (fixture.nativeElement as HTMLElement).remove(); }
});
